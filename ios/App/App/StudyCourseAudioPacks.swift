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
        value.range(of: #"\A[a-f0-9]{64}\z"#, options: .regularExpression) != nil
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
        value.range(of: #"\A[a-z0-9-]{1,64}\z"#, options: .regularExpression) != nil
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
    private struct Manifest: Decodable {
        struct Clip: Decodable {
            let name: String
            let bytes: Int
        }

        let files: [Clip]
        let recordings: [String: String]
    }

    let directory: URL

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
        let names = (try? FileManager.default.contentsOfDirectory(atPath: directory.path)) ?? []
        var packs: [String: StudyCourseAudioInstallation] = [:]
        for unitID in names where StudyCourseAudioJob.isUnitID(unitID) {
            guard let data = try? Data(contentsOf: installedManifest(for: unitID)),
                  let pack = try? JSONDecoder().decode(StudyCourseAudioInstallation.self, from: data),
                  pack.offer.isValid, pack.recordings.count == pack.offer.recordingCount,
                  pack.recordings.values.allSatisfy({ Self.isClipName($0) &&
                      FileManager.default.fileExists(atPath: clipURL(unitID: unitID, offer: pack.offer, name: $0).path) })
            else { continue }
            packs[unitID] = pack
        }
        return packs
    }

    func clipURL(unitID: String, offer: StudyCourseAudioOffer, name: String) -> URL {
        unitDirectory(unitID).appendingPathComponent(offer.sha256, isDirectory: true).appendingPathComponent(name)
    }

    private func jobURL(for taskID: Int) -> URL {
        directory.appendingPathComponent("task-\(taskID).json")
    }

    func save(_ job: StudyCourseAudioJob, for taskID: Int) throws {
        try prepareDirectory()
        try JSONEncoder().encode(job).write(to: jobURL(for: taskID), options: .atomic)
    }

    func job(for taskID: Int, requestURL: URL?) -> StudyCourseAudioJob? {
        guard let data = try? Data(contentsOf: jobURL(for: taskID)),
              let job = try? JSONDecoder().decode(StudyCourseAudioJob.self, from: data), job.isValid,
              requestURL?.lastPathComponent == job.offer.filename(for: job.unitID) else { return nil }
        return job
    }

    func clearJob(_ taskID: Int) { try? FileManager.default.removeItem(at: jobURL(for: taskID)) }

    private static func isClipName(_ name: String) -> Bool {
        name.hasSuffix(".mp3") && StudyCourseAudioOffer.isDigest(String(name.dropLast(4)))
    }

    func install(_ job: StudyCourseAudioJob, from download: URL) throws -> StudyCourseAudioInstallation {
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

        try prepareDirectory()
        let manager = FileManager.default
        let unit = unitDirectory(job.unitID)
        let staging = unit.appendingPathComponent(".installing-\(UUID().uuidString)", isDirectory: true)
        let destination = unit.appendingPathComponent(job.offer.sha256, isDirectory: true)
        try manager.createDirectory(at: staging, withIntermediateDirectories: true)
        defer { try? manager.removeItem(at: staging) }
        for clip in manifest.files {
            guard clip.bytes > 0, clip.bytes <= data.count - offset else { throw StudyCourseAudioPackError.invalidPackage }
            try data.subdata(in: offset ..< offset + clip.bytes).write(to: staging.appendingPathComponent(clip.name))
            offset += clip.bytes
        }
        guard offset == data.count else { throw StudyCourseAudioPackError.invalidPackage }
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
        try FileManager.default.removeItem(at: unitDirectory(unitID))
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
    private static let maximumConcurrentDownloads = 2

    private(set) var offers: [String: StudyCourseAudioOffer] = [:]
    private(set) var installed: [String: StudyCourseAudioInstallation]
    private(set) var progress: [String: Double] = [:]
    private(set) var errors: [String: String] = [:]
    private(set) var catalogStatus: CatalogStatus = .unconfigured
    private(set) var isReady = false

    nonisolated private let storage: StudyCourseAudioStorage
    private var playableClips: [String: URL] = [:]
    @ObservationIgnored private var activeJobs: [Int: StudyCourseAudioJob] = [:]
    @ObservationIgnored private var lastProgressUpdate: [String: ContinuousClock.Instant] = [:]
    @ObservationIgnored private var preferredUnitID: String?
    private var queuedAutomaticDownloads: Set<String> {
        didSet { UserDefaults.standard.set(queuedAutomaticDownloads.sorted(), forKey: Self.queuedDownloadsKey) }
    }
    private var catalogURL: URL?
    private var packBaseURL: URL?
    private var packBaseURLs: [String: URL] = [:]
    private var lastRefresh: Date?
    private var catalogRequest: Task<Void, Never>?
    private var hasConnected = false
    private var backgroundCompletion: (() -> Void)?
    @ObservationIgnored private lazy var session: URLSession = {
        let configuration = URLSessionConfiguration.background(withIdentifier: Self.sessionID)
        configuration.sessionSendsLaunchEvents = true
        return URLSession(configuration: configuration, delegate: self, delegateQueue: nil)
    }()

    private override init() {
        let storage = StudyCourseAudioStorage(directory: URL.applicationSupportDirectory.appendingPathComponent("CourseAudio", isDirectory: true))
        self.storage = storage
        installed = storage.installedPacks()
        queuedAutomaticDownloads = Set(UserDefaults.standard.stringArray(forKey: Self.queuedDownloadsKey) ?? [])
        super.init()
        refreshLookup()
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
        session.getAllTasks { [weak self] tasks in
            let requests = tasks.filter { $0.state != .completed }.map { ($0.taskIdentifier, $0.originalRequest?.url) }
            DispatchQueue.main.async { [weak self] in
                guard let self else { return }
                for (id, url) in requests {
                    guard let job = self.storage.job(for: id, requestURL: url) else { continue }
                    self.activeJobs[id] = job
                    if self.progress[job.unitID] == nil { self.progress[job.unitID] = 0 }
                }
                self.isReady = true
                self.startQueuedAutomaticDownloads()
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
                startQueuedAutomaticDownloads()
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
        Task { await retryQueuedAutomaticDownloads(forceCatalogRefresh: forceCatalogRefresh) }
    }

    func isQueued(_ unitID: String) -> Bool {
        queuedAutomaticDownloads.contains(unitID)
    }

    func retryQueuedAutomaticDownloads(forceCatalogRefresh: Bool = false) async {
        guard !queuedAutomaticDownloads.isEmpty else { return }
        guard automaticDownloadsEnabled else {
            queuedAutomaticDownloads.removeAll()
            return
        }
        await refreshCatalog(force: forceCatalogRefresh)
        startQueuedAutomaticDownloads()
    }

    func clearQueuedAutomaticDownloads() {
        queuedAutomaticDownloads.removeAll()
    }

    private var automaticDownloadsEnabled: Bool {
        true
    }

    private func taskID(for unitID: String) -> Int? {
        activeJobs.first { $0.value.unitID == unitID }?.key
    }

    private func startQueuedAutomaticDownloads() {
        guard automaticDownloadsEnabled else {
            queuedAutomaticDownloads.removeAll()
            return
        }
        guard isReady, catalogStatus == .ready else { return }
        var pending = queuedAutomaticDownloads.filter { id in
            guard taskID(for: id) == nil, let offer = offers[id] else { return false }
            return installed[id]?.offer != offer
        }
        if activeJobs.count < Self.maximumConcurrentDownloads, let id = preferredUnitID, pending.remove(id) != nil {
            download(unitID: id)
        }
        for id in pending.sorted() {
            guard activeJobs.count < Self.maximumConcurrentDownloads else { break }
            download(unitID: id)
            pending.remove(id)
        }
        if pending != queuedAutomaticDownloads { queuedAutomaticDownloads = pending }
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
            errors[unitID] = "无法保存下载任务，请检查设备剩余空间。"
        }
    }

    func remove(unitID: String) {
        guard installed[unitID] != nil, taskID(for: unitID) == nil else { return }
        do {
            try storage.remove(unitID: unitID)
            installed[unitID] = nil
            errors[unitID] = nil
            refreshLookup()
        } catch {
            errors[unitID] = "暂时无法删除此音频包。"
        }
    }

    func recordingURL(for text: String, matching filename: String? = nil) -> URL? {
        let key = text.trimmingCharacters(in: .whitespacesAndNewlines).precomposedStringWithCanonicalMapping
        let preferred = playableClips[key]
        guard let filename, preferred?.lastPathComponent != filename else { return preferred }
        for (unitID, pack) in installed where pack.recordings[key] == filename {
            return storage.clipURL(unitID: unitID, offer: pack.offer, name: filename)
        }
        return nil
    }

    private func refreshLookup() {
        var lookup: [String: URL] = [:]
        for unit in installed.keys.sorted() {
            guard let pack = installed[unit] else { continue }
            for (text, name) in pack.recordings {
                lookup[text] = storage.clipURL(unitID: unit, offer: pack.offer, name: name)
            }
        }
        playableClips = lookup
    }

    private func finished(_ id: Int, job: StudyCourseAudioJob, pack: StudyCourseAudioInstallation?, error: String? = nil) {
        let unitID = job.unitID
        activeJobs[id] = nil
        guard taskID(for: unitID) == nil else { return }
        lastProgressUpdate[unitID] = nil
        progress[unitID] = nil
        if let pack {
            installed[unitID] = pack
            errors[unitID] = nil
            refreshLookup()
        } else {
            errors[unitID] = error ?? "音频校验或安装失败。"
        }
        startQueuedAutomaticDownloads()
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
        guard let job = storage.job(for: id, requestURL: downloadTask.originalRequest?.url) else { return }
        var pack: StudyCourseAudioInstallation?
        var error: String?
        if let response = downloadTask.response as? HTTPURLResponse,
           (200 ... 299).contains(response.statusCode), response.url?.scheme == "https" {
            pack = try? storage.install(job, from: location)
        } else if let status = (downloadTask.response as? HTTPURLResponse)?.statusCode {
            error = "音频下载失败（HTTP \(status)）。"
        } else {
            error = "未收到有效的音频下载响应。"
        }
        storage.clearJob(id)
        DispatchQueue.main.async { [pack, error] in self.finished(id, job: job, pack: pack, error: error) }
    }

    nonisolated func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        let id = task.taskIdentifier
        guard let error, let job = storage.job(for: id, requestURL: task.originalRequest?.url) else { return }
        storage.clearJob(id)
        let message = "音频下载连接失败（\((error as NSError).code)）。"
        DispatchQueue.main.async { self.finished(id, job: job, pack: nil, error: message) }
    }

    nonisolated func urlSessionDidFinishEvents(forBackgroundURLSession session: URLSession) {
        DispatchQueue.main.async {
            let completion = self.backgroundCompletion
            self.backgroundCompletion = nil
            completion?()
        }
    }
}
