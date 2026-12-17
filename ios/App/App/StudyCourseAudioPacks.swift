import CryptoKit
import Foundation
import Observation

struct StudyCourseAudioOffer: Codable, Equatable, Sendable {
    let bytes: Int
    let sha256: String
    let recordingCount: Int

    var isValid: Bool {
        (5 ... 128 * 1024 * 1024).contains(bytes) && recordingCount > 0 &&
            Self.isDigest(sha256)
    }

    static func isDigest(_ value: String) -> Bool {
        value.utf8.count == 64 && value.utf8.allSatisfy {
            ($0 >= 48 && $0 <= 57) || ($0 >= 97 && $0 <= 102)
        }
    }

    func filename(for unitID: String) -> String { "\(unitID)-\(sha256).alefaudio" }
}

struct StudyCourseAudioCatalog: Decodable {
    private static let publishedURL = "https://raw.githubusercontent.com/xxm-666/Alef/course-audio-catalog/catalog.json"
    private static let contentsAPI = URL(string: "https://api.github.com/repos/xxm-666/Alef/contents/catalog.json?ref=course-audio-catalog")

    let version: Int
    let baseUrl: URL?
    let packBaseUrls: [String: URL]?
    let packs: [String: StudyCourseAudioOffer]

    static func requests(for url: URL) -> [URLRequest] {
        let primary = URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        guard url.absoluteString == publishedURL, let contentsAPI else { return [primary] }
        var fallback = URLRequest(url: contentsAPI, cachePolicy: .reloadIgnoringLocalCacheData, timeoutInterval: 15)
        fallback.setValue("application/vnd.github.raw+json", forHTTPHeaderField: "Accept")
        return [primary, fallback]
    }
}

struct StudyCourseAudioJob: Codable, Sendable {
    let unitID: String
    let offer: StudyCourseAudioOffer

    var isValid: Bool {
        Self.isUnitID(unitID) && offer.isValid
    }

    static func isUnitID(_ value: String) -> Bool {
        let bytes = value.utf8
        return (1 ... 64).contains(bytes.count) && bytes.allSatisfy {
            ($0 >= 97 && $0 <= 122) || ($0 >= 48 && $0 <= 57) || $0 == 45
        }
    }
}

struct StudyCourseAudioInstallation: Codable, Sendable {
    let offer: StudyCourseAudioOffer
    let recordings: [String: String]
}

enum StudyCourseAudioPackError: Error {
    case invalidPackage
}

struct StudyCourseAudioStorage: Sendable {
    // Copies used by the background delegate and the UI share one commit lock.
    // Hashing and unpacking happen outside it, in an independent staging folder.
    private final class Mutations: @unchecked Sendable {
        let lock = NSLock()
        var generation: UInt64 = 0
    }
    private let mutations = Mutations()
    var generation: UInt64 { mutations.lock.withLock { mutations.generation } }

    private struct Manifest: Decodable {
        struct Clip: Decodable {
            let name: String
            let bytes: Int
        }

        let files: [Clip]
        let recordings: [String: String]
    }

    let directory: URL

    init(directory: URL) { self.directory = directory }

    private func prepareDirectory() throws {
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        var directoryURL = directory
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try directoryURL.setResourceValues(values)
    }

    private func unitDirectory(_ unitID: String) -> URL {
        directory.appendingPathComponent(unitID, isDirectory: true)
    }

    private func installedManifest(for unitID: String) -> URL {
        unitDirectory(unitID).appendingPathComponent("active.json")
    }

    func installedPacks() -> [String: StudyCourseAudioInstallation] {
        let manager = FileManager.default
        let names = (try? manager.contentsOfDirectory(atPath: directory.path)) ?? []
        let decoder = JSONDecoder()
        var packs: [String: StudyCourseAudioInstallation] = [:]
        for unitID in names where StudyCourseAudioJob.isUnitID(unitID) {
            guard let data = try? Data(contentsOf: installedManifest(for: unitID)),
                  let pack = try? decoder.decode(StudyCourseAudioInstallation.self, from: data),
                  pack.offer.isValid, pack.recordings.count == pack.offer.recordingCount
            else { continue }
            let versionPath = unitDirectory(unitID).appendingPathComponent(pack.offer.sha256, isDirectory: true).path
            guard let files = try? manager.contentsOfDirectory(atPath: versionPath) else { continue }
            let present = Set(files)
            let expected = Set(pack.recordings.values)
            guard expected.allSatisfy({ Self.isClipName($0) && present.contains($0) }) else { continue }
            packs[unitID] = pack
        }
        return packs
    }

    func clipURL(unitID: String, offer: StudyCourseAudioOffer, name: String) -> URL {
        clipURL(unitID: unitID, sha256: offer.sha256, name: name)
    }

    func clipURL(unitID: String, sha256: String, name: String) -> URL {
        unitDirectory(unitID).appendingPathComponent(sha256, isDirectory: true).appendingPathComponent(name)
    }

    private func jobURL(for taskID: Int) -> URL {
        directory.appendingPathComponent("task-\(taskID).json")
    }

    func save(_ job: StudyCourseAudioJob, for taskID: Int) throws {
        try mutations.lock.withLock {
            try prepareDirectory()
            try JSONEncoder().encode(job).write(to: jobURL(for: taskID), options: .atomic)
        }
    }

    func job(for taskID: Int, requestURL: URL?) -> StudyCourseAudioJob? {
        guard let data = try? Data(contentsOf: jobURL(for: taskID)),
              let job = try? JSONDecoder().decode(StudyCourseAudioJob.self, from: data), job.isValid,
              requestURL?.lastPathComponent == job.offer.filename(for: job.unitID) else { return nil }
        return job
    }

    func clearJob(_ taskID: Int, generation expected: UInt64) {
        mutations.lock.withLock {
            guard expected == mutations.generation else { return }
            try? FileManager.default.removeItem(at: jobURL(for: taskID))
        }
    }

    private static func isClipName(_ name: String) -> Bool {
        guard name.utf8.count == 68, name.hasSuffix(".mp3") else { return false }
        return name.utf8.prefix(64).allSatisfy {
            ($0 >= 48 && $0 <= 57) || ($0 >= 97 && $0 <= 102)
        }
    }

    func install(_ job: StudyCourseAudioJob, from download: URL,
                 generation expected: UInt64? = nil) throws -> StudyCourseAudioInstallation {
        let token = expected ?? generation
        guard job.isValid, try download.resourceValues(forKeys: [.fileSizeKey]).fileSize == job.offer.bytes else {
            throw StudyCourseAudioPackError.invalidPackage
        }
        let data = try Data(contentsOf: download, options: .mappedIfSafe)
        let digest = SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
        guard data.count == job.offer.bytes, digest == job.offer.sha256 else {
            throw StudyCourseAudioPackError.invalidPackage
        }
        let manifestSize = data.prefix(4).reduce(0) { $0 * 256 + Int($1) }
        guard (1 ... 1024 * 1024).contains(manifestSize), manifestSize <= data.count - 4 else {
            throw StudyCourseAudioPackError.invalidPackage
        }
        var offset = 4 + manifestSize
        let manifest = try JSONDecoder().decode(Manifest.self, from: data.subdata(in: 4 ..< offset))
        let names = Set(manifest.files.map(\.name))
        guard names.count == manifest.files.count, names.allSatisfy(Self.isClipName),
              manifest.recordings.count == job.offer.recordingCount, Set(manifest.recordings.values) == names,
              manifest.recordings.keys.allSatisfy({ !$0.isEmpty }) else {
            throw StudyCourseAudioPackError.invalidPackage
        }

        let manager = FileManager.default
        let unit = unitDirectory(job.unitID)
        let staging = manager.temporaryDirectory.appendingPathComponent("alef-install-\(UUID())", isDirectory: true)
        let destination = unit.appendingPathComponent(job.offer.sha256, isDirectory: true)
        try manager.createDirectory(at: staging, withIntermediateDirectories: true)
        defer { try? manager.removeItem(at: staging) }
        for clip in manifest.files {
            guard clip.bytes > 0, clip.bytes <= data.count - offset else { throw StudyCourseAudioPackError.invalidPackage }
            try data.subdata(in: offset ..< offset + clip.bytes).write(to: staging.appendingPathComponent(clip.name))
            offset += clip.bytes
        }
        guard offset == data.count else { throw StudyCourseAudioPackError.invalidPackage }
        mutations.lock.lock()
        defer { mutations.lock.unlock() }
        guard token == mutations.generation else { throw CancellationError() }
        try prepareDirectory()
        try manager.createDirectory(at: unit, withIntermediateDirectories: true)
        if !manager.fileExists(atPath: destination.path) {
            try manager.moveItem(at: staging, to: destination)
        } else {
            for name in names {
                let file = destination.appendingPathComponent(name)
                try Data(contentsOf: staging.appendingPathComponent(name)).write(to: file, options: .atomic)
            }
        }
        let installed = StudyCourseAudioInstallation(offer: job.offer, recordings: manifest.recordings)
        try JSONEncoder().encode(installed).write(to: installedManifest(for: job.unitID), options: .atomic)
        let versions = (try? manager.contentsOfDirectory(atPath: unit.path)) ?? []
        for version in versions where version != job.offer.sha256 && StudyCourseAudioOffer.isDigest(version) {
            try? manager.removeItem(at: unit.appendingPathComponent(version, isDirectory: true))
        }
        return installed
    }

    func remove(unitID: String) throws {
        mutations.lock.lock()
        defer { mutations.lock.unlock() }
        let target = unitDirectory(unitID)
        guard FileManager.default.fileExists(atPath: target.path) else { return }
        try FileManager.default.removeItem(at: target)
    }

    func removeAll() throws {
        let manager = FileManager.default
        let trash = manager.temporaryDirectory.appendingPathComponent("alef-clear-\(UUID())", isDirectory: true)
        let moved = try mutations.lock.withLock {
            let exists = manager.fileExists(atPath: directory.path)
            // Detach the packs and their task manifests together. A download
            // started after this point will always use a fresh directory.
            if exists { try manager.moveItem(at: directory, to: trash) }
            mutations.generation &+= 1
            return exists
        }
        if moved { try manager.removeItem(at: trash) }
    }
}

struct StudyCourseAudioIndex: Sendable {
    struct Clip: Equatable, Sendable {
        let unitID: String
        let sha256: String
        let filename: String
    }

    private(set) var clips: [String: Clip] = [:]

    init(installed: [String: StudyCourseAudioInstallation] = [:]) {
        rebuild(from: installed)
    }

    mutating func rebuild(from installed: [String: StudyCourseAudioInstallation]) {
        var next: [String: Clip] = [:]
        next.reserveCapacity(installed.values.reduce(0) { $0 + $1.recordings.count })
        for unitID in installed.keys.sorted() {
            guard let pack = installed[unitID] else { continue }
            let sha256 = pack.offer.sha256
            for (text, filename) in pack.recordings {
                next[text] = Clip(unitID: unitID, sha256: sha256, filename: filename)
            }
        }
        clips = next
    }

    mutating func apply(unitID: String, from previous: StudyCourseAudioInstallation?,
                        to pack: StudyCourseAudioInstallation,
                        installed: [String: StudyCourseAudioInstallation]) {
        if let previous, previous.recordings.keys.contains(where: { pack.recordings[$0] == nil }) {
            rebuild(from: installed)
            return
        }
        let sha256 = pack.offer.sha256
        for (text, filename) in pack.recordings {
            if let existing = clips[text], existing.unitID > unitID {
                continue
            }
            clips[text] = Clip(unitID: unitID, sha256: sha256, filename: filename)
        }
    }

    subscript(key: String) -> Clip? {
        clips[key]
    }
}

@MainActor
@Observable final class StudyCourseAudioPacks: NSObject, URLSessionDownloadDelegate {
    enum CatalogStatus: Equatable {
        case unconfigured, checking, ready, failed
    }

    static let shared = StudyCourseAudioPacks()
    static let sessionID = "com.xxm666.alef.course-audio"
    nonisolated static let automaticDownloadPreferenceKey = "alef.offlineAudio.automaticDownload"
    nonisolated static let automaticDownloadDefault = true
    private static let queuedDownloadsKey = "alef.offlineAudio.queuedDownloads"
    private static let manualDownloadsKey = "alef.offlineAudio.manualDownloads"
    private static let maximumConcurrentDownloads = 2

    private(set) var offers: [String: StudyCourseAudioOffer] = [:]
    private(set) var installed: [String: StudyCourseAudioInstallation] = [:]
    private(set) var progress: [String: Double] = [:]
    private(set) var errors: [String: String] = [:]
    private(set) var catalogStatus: CatalogStatus = .unconfigured
    private(set) var isReady = false
    var automaticDownloadsEnabled: Bool {
        didSet {
            UserDefaults.standard.set(automaticDownloadsEnabled, forKey: Self.automaticDownloadPreferenceKey)
            if !automaticDownloadsEnabled {
                queuedAutomaticDownloads.removeAll()
            }
        }
    }

    nonisolated private let storage: StudyCourseAudioStorage
    @ObservationIgnored private var index = StudyCourseAudioIndex()
    @ObservationIgnored private var activeJobs: [Int: StudyCourseAudioJob] = [:]
    @ObservationIgnored private var lastProgressUpdate: [String: ContinuousClock.Instant] = [:]
    @ObservationIgnored private var preferredUnitID: String?
    private var queuedAutomaticDownloads: Set<String> {
        didSet { UserDefaults.standard.set(queuedAutomaticDownloads.sorted(), forKey: Self.queuedDownloadsKey) }
    }
    private var queuedManualDownloads: Set<String> {
        didSet { UserDefaults.standard.set(queuedManualDownloads.sorted(), forKey: Self.manualDownloadsKey) }
    }
    @ObservationIgnored private var catalogURL: URL?
    @ObservationIgnored private var packBaseURL: URL?
    @ObservationIgnored private var packBaseURLs: [String: URL] = [:]
    @ObservationIgnored private var lastRefresh: Date?
    @ObservationIgnored private var catalogRequest: Task<Void, Never>?
    @ObservationIgnored private var hasConnected = false
    @ObservationIgnored private var hasLoadedInstalled = false
    @ObservationIgnored private var hasLoadedSessionTasks = false
    @ObservationIgnored private var finishedDuringSessionLoad: Set<Int> = []
    @ObservationIgnored private var mutatedDuringInitialLoad: Set<String> = []
    @ObservationIgnored private var clearedDuringInitialLoad = false
    @ObservationIgnored private var backgroundCompletion: (() -> Void)?
    @ObservationIgnored private lazy var session: URLSession = {
        let configuration = URLSessionConfiguration.background(withIdentifier: Self.sessionID)
        configuration.sessionSendsLaunchEvents = true
        return URLSession(configuration: configuration, delegate: self, delegateQueue: nil)
    }()

    private override init() {
        let storage = StudyCourseAudioStorage(directory: URL.applicationSupportDirectory.appendingPathComponent("CourseAudio", isDirectory: true))
        self.storage = storage
        automaticDownloadsEnabled = UserDefaults.standard.object(forKey: Self.automaticDownloadPreferenceKey) as? Bool
            ?? Self.automaticDownloadDefault
        queuedAutomaticDownloads = Set(UserDefaults.standard.stringArray(forKey: Self.queuedDownloadsKey) ?? [])
        queuedManualDownloads = Set(UserDefaults.standard.stringArray(forKey: Self.manualDownloadsKey) ?? [])
        super.init()
        Task.detached(priority: .userInitiated) { [weak self] in
            let loaded = storage.installedPacks()
            let prebuiltIndex = StudyCourseAudioIndex(installed: loaded)
            await self?.finishInitialLoad(loaded, index: prebuiltIndex)
        }
    }

    private func finishInitialLoad(_ loaded: [String: StudyCourseAudioInstallation],
                                   index prebuiltIndex: StudyCourseAudioIndex) {
        hasLoadedInstalled = true
        if clearedDuringInitialLoad {
            clearedDuringInitialLoad = false
            mutatedDuringInitialLoad.removeAll()
        } else if mutatedDuringInitialLoad.isEmpty {
            installed = loaded
            index = prebuiltIndex
        } else {
            for (unitID, pack) in loaded where !mutatedDuringInitialLoad.contains(unitID) {
                installed[unitID] = pack
            }
            mutatedDuringInitialLoad.removeAll()
            index.rebuild(from: installed)
        }
        updateReadiness()
    }

    private func updateReadiness() {
        guard hasLoadedInstalled && hasLoadedSessionTasks else { return }
        if !isReady { isReady = true }
        startQueuedDownloads()
    }

    private static func isHTTPS(_ url: URL) -> Bool {
        url.scheme == "https" && url.host != nil && url.user == nil && url.password == nil
    }

    private static func isPackBase(_ url: URL) -> Bool {
        isHTTPS(url) && url.query == nil && url.fragment == nil
    }

    func configure(catalogURL: URL?) {
        let url = catalogURL.flatMap { Self.isHTTPS($0) ? $0 : nil }
        guard self.catalogURL != url else { return }
        self.catalogURL = url
        catalogStatus = url == nil ? .unconfigured : .checking
        if url != nil { connect() }
    }

    private func connect() {
        guard !hasConnected else { return }
        hasConnected = true
        let storage = self.storage
        let generation = storage.generation
        session.getAllTasks { [weak self] tasks in
            let jobs = tasks.filter { $0.state != .completed }.compactMap { task -> (Int, StudyCourseAudioJob)? in
                guard let job = storage.job(for: task.taskIdentifier, requestURL: task.originalRequest?.url) else { return nil }
                return (task.taskIdentifier, job)
            }
            DispatchQueue.main.async { [weak self] in
                guard let self else { return }
                for (id, job) in jobs where generation == storage.generation && !self.finishedDuringSessionLoad.contains(id) {
                    self.activeJobs[id] = job
                    if self.progress[job.unitID] == nil { self.progress[job.unitID] = 0 }
                }
                self.finishedDuringSessionLoad.removeAll()
                self.hasLoadedSessionTasks = true
                self.updateReadiness()
            }
        }
    }

    func handleBackgroundEvents(completion: @escaping () -> Void) {
        backgroundCompletion = completion
        connect()
    }

    func refreshCatalog(force: Bool = false) async {
        if let catalogRequest {
            await catalogRequest.value
            return
        }
        guard let catalogURL,
              force || lastRefresh.map({ Date().timeIntervalSince($0) >= 300 }) != false else { return }
        catalogStatus = .checking
        let task = Task { await fetchCatalog(from: catalogURL) }
        catalogRequest = task
        await task.value
        catalogRequest = nil
    }

    private func fetchCatalog(from catalogURL: URL) async {
        let requests = StudyCourseAudioCatalog.requests(for: catalogURL)
        for request in requests {
            do {
                let (data, response) = try await URLSession.shared.data(for: request)
                guard let http = response as? HTTPURLResponse, http.url.map(Self.isHTTPS) == true else {
                    continue
                }
                if http.statusCode == 404, requests.count == 1, offers.isEmpty {
                    lastRefresh = Date()
                    catalogStatus = .ready
                    return
                }
                guard http.statusCode == 200, data.count <= 1024 * 1024 else { continue }
                let catalog = try JSONDecoder().decode(StudyCourseAudioCatalog.self, from: data)
                let base = catalog.baseUrl ?? catalogURL.deletingLastPathComponent().appendingPathComponent("packs", isDirectory: true)
                let overrides = catalog.packBaseUrls ?? [:]
                guard catalog.version == 1, Self.isPackBase(base),
                      overrides.allSatisfy({ catalog.packs[$0.key] != nil && Self.isPackBase($0.value) }),
                      catalog.packs.allSatisfy({ StudyCourseAudioJob(unitID: $0.key, offer: $0.value).isValid }) else {
                    continue
                }
                packBaseURL = base
                packBaseURLs = overrides
                offers = catalog.packs
                lastRefresh = Date()
                catalogStatus = .ready
                startQueuedDownloads()
                return
            } catch {
                continue
            }
        }
        catalogStatus = .failed
    }

    func enqueueAutomaticDownloads(_ packIDs: [String], prioritize: Bool = false, forceCatalogRefresh: Bool = false) {
        guard catalogURL != nil, automaticDownloadsEnabled, !packIDs.isEmpty else { return }
        if prioritize { preferredUnitID = packIDs.first }
        let pending = queuedAutomaticDownloads.union(packIDs)
        if pending != queuedAutomaticDownloads { queuedAutomaticDownloads = pending }
        Task { await retryQueuedDownloads(forceCatalogRefresh: forceCatalogRefresh) }
    }

    func requestDownload(_ unitID: String, forceCatalogRefresh: Bool = false) {
        guard catalogURL != nil else { return }
        queuedManualDownloads.insert(unitID)
        errors[unitID] = nil
        Task { await retryQueuedDownloads(forceCatalogRefresh: forceCatalogRefresh) }
    }

    func isQueued(_ unitID: String) -> Bool {
        queuedManualDownloads.contains(unitID) || queuedAutomaticDownloads.contains(unitID)
    }

    func retryQueuedDownloads(forceCatalogRefresh: Bool = false) async {
        if !automaticDownloadsEnabled { queuedAutomaticDownloads.removeAll() }
        guard !queuedManualDownloads.isEmpty || !queuedAutomaticDownloads.isEmpty else { return }
        await refreshCatalog(force: forceCatalogRefresh)
        startQueuedDownloads()
    }

    private func taskID(for unitID: String) -> Int? {
        activeJobs.first { $0.value.unitID == unitID }?.key
    }

    private func startQueuedDownloads() {
        guard isReady, catalogStatus == .ready else { return }
        let automatic = automaticDownloadsEnabled ? queuedAutomaticDownloads : []
        var pending = queuedManualDownloads.union(automatic).filter { id in
            guard taskID(for: id) == nil, let offer = offers[id] else { return false }
            return installed[id]?.offer != offer
        }
        let manual = pending.intersection(queuedManualDownloads).sorted()
        var remaining = pending.subtracting(queuedManualDownloads)
        var order = manual
        if let preferredUnitID, remaining.remove(preferredUnitID) != nil {
            order.append(preferredUnitID)
        }
        for id in order + remaining.sorted() {
            guard activeJobs.count < Self.maximumConcurrentDownloads else { break }
            download(unitID: id)
            pending.remove(id)
        }
        let manualQueue = queuedManualDownloads.intersection(pending)
        let automaticQueue = pending.subtracting(manualQueue)
        if manualQueue != queuedManualDownloads { queuedManualDownloads = manualQueue }
        if automaticQueue != queuedAutomaticDownloads { queuedAutomaticDownloads = automaticQueue }
    }

    private func download(unitID: String) {
        guard isReady, taskID(for: unitID) == nil, let offer = offers[unitID],
              let base = packBaseURLs[unitID] ?? packBaseURL,
              installed[unitID]?.offer != offer else { return }
        let job = StudyCourseAudioJob(unitID: unitID, offer: offer)
        let task = session.downloadTask(with: base.appendingPathComponent(offer.filename(for: unitID)))
        do {
            try storage.save(job, for: task.taskIdentifier)
            activeJobs[task.taskIdentifier] = job
            progress[unitID] = 0
            errors[unitID] = nil
            task.resume()
        } catch {
            task.cancel()
            errors[unitID] = studyL10n("无法保存下载任务，请检查设备剩余空间。")
        }
    }

    var totalInstalledBytes: Int64 {
        installed.values.reduce(into: Int64(0)) { $0 += Int64($1.offer.bytes) }
    }

    var totalInstalledRecordings: Int {
        installed.values.reduce(0) { $0 + $1.offer.recordingCount }
    }

    var isDownloading: Bool {
        !progress.isEmpty
    }

    func isDownloading(_ unitID: String) -> Bool {
        progress[unitID] != nil
    }

    func remove(unitID: String) {
        remove(unitIDs: [unitID])
    }

    @discardableResult
    func remove(unitIDs: [String]) -> (count: Int, bytes: Int64) {
        let targetSet = Set(unitIDs)
        guard !targetSet.isEmpty, !hasConnected || hasLoadedSessionTasks else { return (0, 0) }
        queuedManualDownloads.subtract(targetSet)
        let remainingQueue = queuedAutomaticDownloads.subtracting(targetSet)
        if remainingQueue != queuedAutomaticDownloads {
            queuedAutomaticDownloads = remainingQueue
        }
        if let preferredUnitID, targetSet.contains(preferredUnitID) {
            self.preferredUnitID = nil
        }
        var removedCount = 0
        var removedBytes: Int64 = 0
        for unitID in targetSet where taskID(for: unitID) == nil {
            guard let pack = installed[unitID] else { continue }
            do {
                try storage.remove(unitID: unitID)
                if !hasLoadedInstalled { mutatedDuringInitialLoad.insert(unitID) }
                installed[unitID] = nil
                errors[unitID] = nil
                removedCount += 1
                removedBytes += Int64(pack.offer.bytes)
            } catch {
                errors[unitID] = studyL10n("暂时无法删除此音频包。")
            }
        }
        if removedCount > 0 {
            index.rebuild(from: installed)
        }
        return (removedCount, removedBytes)
    }

    @discardableResult
    func removeAll() -> Bool {
        let generation = storage.generation
        var success = true
        do {
            try storage.removeAll()
        } catch {
            // If detaching failed the old folder is still live. If only trash
            // deletion failed, clear the index but report the partial failure.
            guard storage.generation != generation else { return false }
            success = false
        }
        queuedManualDownloads.removeAll()
        queuedAutomaticDownloads.removeAll()
        preferredUnitID = nil
        if hasConnected {
            session.getAllTasks { [weak self] tasks in
                DispatchQueue.main.async { [weak self] in
                    guard let self else { return }
                    for task in tasks where task.state != .completed && self.activeJobs[task.taskIdentifier] == nil {
                        task.cancel()
                    }
                }
            }
        }
        activeJobs.removeAll()
        lastProgressUpdate.removeAll()
        progress.removeAll()
        errors.removeAll()
        if !hasLoadedInstalled {
            clearedDuringInitialLoad = true
            mutatedDuringInitialLoad.removeAll()
        }
        installed.removeAll()
        index.rebuild(from: [:])
        return success
    }

    func recordingURL(for text: String, matching filename: String? = nil) -> URL? {
        let key = text.trimmingCharacters(in: .whitespacesAndNewlines).precomposedStringWithCanonicalMapping
        if let preferred = index[key], filename == nil || preferred.filename == filename {
            return storage.clipURL(unitID: preferred.unitID, sha256: preferred.sha256, name: preferred.filename)
        }
        guard let filename else { return nil }
        for (unitID, pack) in installed where pack.recordings[key] == filename {
            return storage.clipURL(unitID: unitID, offer: pack.offer, name: filename)
        }
        return nil
    }

    private func finished(_ id: Int, generation: UInt64, job: StudyCourseAudioJob, pack: StudyCourseAudioInstallation?,
                          error: String? = nil, cancelled: Bool = false) {
        guard storage.generation == generation else { return }
        if !hasLoadedSessionTasks { finishedDuringSessionLoad.insert(id) }
        let unitID = job.unitID
        activeJobs[id] = nil
        guard taskID(for: unitID) == nil else { return }
        lastProgressUpdate[unitID] = nil
        progress[unitID] = nil
        if let pack {
            let previous = installed[unitID]
            if !hasLoadedInstalled { mutatedDuringInitialLoad.insert(unitID) }
            installed[unitID] = pack
            errors[unitID] = nil
            index.apply(unitID: unitID, from: previous, to: pack, installed: installed)
        } else if !cancelled {
            errors[unitID] = error ?? studyL10n("音频校验或安装失败。")
        }
        startQueuedDownloads()
    }

    nonisolated func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask,
                                didWriteData bytesWritten: Int64, totalBytesWritten: Int64,
                                totalBytesExpectedToWrite: Int64) {
        let id = downloadTask.taskIdentifier
        DispatchQueue.main.async {
            guard let job = self.activeJobs[id] else { return }
            guard totalBytesWritten <= Int64(job.offer.bytes) else {
                downloadTask.cancel()
                return
            }
            let unitID = job.unitID
            let fraction = Double(totalBytesWritten) / Double(job.offer.bytes)
            guard fraction > (self.progress[unitID] ?? 0) else { return }
            let now = ContinuousClock.now
            if fraction < 1, let previous = self.lastProgressUpdate[unitID],
               previous.duration(to: now) < .milliseconds(250) { return }
            self.lastProgressUpdate[unitID] = now
            self.progress[unitID] = fraction
        }
    }

    nonisolated func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask,
                                didFinishDownloadingTo location: URL) {
        let id = downloadTask.taskIdentifier
        let generation = storage.generation
        guard let job = storage.job(for: id, requestURL: downloadTask.originalRequest?.url) else { return }
        var pack: StudyCourseAudioInstallation?
        var error: String?
        if let response = downloadTask.response as? HTTPURLResponse,
           (200 ... 299).contains(response.statusCode), response.url?.scheme == "https" {
            pack = try? storage.install(job, from: location, generation: generation)
        } else if let status = (downloadTask.response as? HTTPURLResponse)?.statusCode {
            error = studyL10n("音频下载失败（HTTP %lld）。", status)
        } else {
            error = studyL10n("未收到有效的音频下载响应。")
        }
        storage.clearJob(id, generation: generation)
        DispatchQueue.main.async { [pack, error] in
            self.finished(id, generation: generation, job: job, pack: pack, error: error)
        }
    }

    nonisolated func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        let id = task.taskIdentifier
        let generation = storage.generation
        guard let error, let job = storage.job(for: id, requestURL: task.originalRequest?.url) else { return }
        storage.clearJob(id, generation: generation)
        let nsError = error as NSError
        if nsError.code == NSURLErrorCancelled {
            DispatchQueue.main.async { self.finished(id, generation: generation, job: job, pack: nil, cancelled: true) }
            return
        }
        let message = studyL10n("音频下载连接失败（%lld）。", nsError.code)
        DispatchQueue.main.async { self.finished(id, generation: generation, job: job, pack: nil, error: message) }
    }

    nonisolated func urlSessionDidFinishEvents(forBackgroundURLSession session: URLSession) {
        DispatchQueue.main.async {
            let completion = self.backgroundCompletion
            self.backgroundCompletion = nil
            completion?()
        }
    }
}
