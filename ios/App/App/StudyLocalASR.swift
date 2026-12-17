import AVFAudio
import CryptoKit
import Foundation
import Observation
import UIKit
#if canImport(whisper)
import whisper
#endif

enum StudyLocalASRSettings {
    static let enabledKey = "alef.device.localASREnabled"
}

struct StudyLocalASRModel: Codable, Equatable, Sendable {
    let id: String
    let title: String
    let filename: String
    let bytes: Int64
    let sha256: String
    let downloadURLs: [URL]

    static let ivritTurboQ5 = StudyLocalASRModel(
        id: "ivrit-whisper-large-v3-turbo-q5_0",
        title: "Ivrit Whisper Large V3 Turbo (Q5_0)",
        filename: "ggml-ivrit-large-v3-turbo-q5_0.bin",
        bytes: 574_041_195,
        sha256: "6c1da92e8e41dd64b8cc402eee7eb7a433d2152567e1a4d9cf181fefcc67a572",
        downloadURLs: [
            URL(string: "https://huggingface.co/tagidu/ivrit-whisper-large-v3-turbo-ggml-quantized/resolve/main/ggml-ivrit-large-v3-turbo-q5_0.bin")!,
            URL(string: "https://hf-mirror.com/tagidu/ivrit-whisper-large-v3-turbo-ggml-quantized/resolve/main/ggml-ivrit-large-v3-turbo-q5_0.bin")!,
        ]
    )

    var formattedSize: String {
        ByteCountFormatter.string(fromByteCount: bytes, countStyle: .file)
    }
}

struct StudyLocalASRInstallation: Codable, Equatable, Sendable {
    let id: String
    let filename: String
    let bytes: Int64
    let sha256: String
}

enum StudyLocalASRError: LocalizedError, Equatable {
    case engineUnavailable
    case notDownloaded
    case invalidDownload
    case verificationFailed
    case invalidAudio
    case modelLoadFailed
    case transcriptionFailed

    var errorDescription: String? {
        switch self {
        case .engineUnavailable: studyL10n("当前构建未内置本地语音识别引擎。")
        case .notDownloaded: studyL10n("尚未下载本地识别模型，请先到「我的 → AI 与语音识别」下载。")
        case .invalidDownload: studyL10n("模型文件大小与预期不符，请重试下载。")
        case .verificationFailed: studyL10n("模型完整性校验（SHA-256）失败，已自动清理，请重试下载。")
        case .invalidAudio: studyL10n("无法解码本次跟读录音，请重录后再试。")
        case .modelLoadFailed: studyL10n("无法加载本地识别模型，可能是设备可用内存不足，请关闭部分后台应用后重试。")
        case .transcriptionFailed: studyL10n("本地识别未完成，请重录后再试。")
        }
    }
}

struct StudyLocalASRStorage: Sendable {
    let directory: URL

    var metadataURL: URL {
        directory.appendingPathComponent("active.json")
    }

    func modelURL(for filename: String) -> URL {
        directory.appendingPathComponent(filename)
    }

    private func prepareDirectory() throws {
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        var dirURL = directory
        var values = URLResourceValues()
        values.isExcludedFromBackup = true
        try dirURL.setResourceValues(values)
    }

    func installedModel(matching expected: StudyLocalASRModel = .ivritTurboQ5) -> StudyLocalASRInstallation? {
        guard let data = try? Data(contentsOf: metadataURL),
              let record = try? JSONDecoder().decode(StudyLocalASRInstallation.self, from: data),
              record.id == expected.id,
              record.filename == expected.filename,
              record.bytes == expected.bytes,
              record.sha256 == expected.sha256
        else { return nil }
        let path = modelURL(for: record.filename)
        guard let size = (try? path.resourceValues(forKeys: [.fileSizeKey]).fileSize).map(Int64.init),
              size == expected.bytes
        else { return nil }
        return record
    }

    static func sha256Hex(of fileURL: URL) throws -> String {
        let handle = try FileHandle(forReadingFrom: fileURL)
        defer { try? handle.close() }
        var hasher = SHA256()
        while let chunk = try handle.read(upToCount: 1_048_576), !chunk.isEmpty {
            try Task.checkCancellation()
            hasher.update(data: chunk)
        }
        return hasher.finalize().map { String(format: "%02x", $0) }.joined()
    }

    func install(from downloadedURL: URL, model: StudyLocalASRModel = .ivritTurboQ5,
                 moveSource: Bool = false) throws -> StudyLocalASRInstallation {
        let staging = try stage(from: downloadedURL, model: model, moveSource: moveSource)
        defer { try? FileManager.default.removeItem(at: staging) }
        return try commit(staging, model: model)
    }

    func stage(from downloadedURL: URL, model: StudyLocalASRModel, moveSource: Bool) throws -> URL {
        guard let size = (try? downloadedURL.resourceValues(forKeys: [.fileSizeKey]).fileSize).map(Int64.init),
              size == model.bytes
        else {
            throw StudyLocalASRError.invalidDownload
        }
        let digest = try Self.sha256Hex(of: downloadedURL)
        try Task.checkCancellation()
        guard digest == model.sha256 else {
            throw StudyLocalASRError.verificationFailed
        }

        try prepareDirectory()
        let manager = FileManager.default
        let staging = directory.appendingPathComponent(".installing-\(UUID().uuidString).bin")
        do {
            if moveSource, (try? manager.moveItem(at: downloadedURL, to: staging)) != nil {
                return staging
            }
            try manager.copyItem(at: downloadedURL, to: staging)
            return staging
        } catch {
            try? manager.removeItem(at: staging)
            throw error
        }
    }

    // The manager checks ownership immediately before this same-directory rename.
    func commit(_ staging: URL, model: StudyLocalASRModel) throws -> StudyLocalASRInstallation {
        let manager = FileManager.default
        let destination = modelURL(for: model.filename)
        if manager.fileExists(atPath: destination.path) {
            _ = try manager.replaceItemAt(destination, withItemAt: staging)
        } else {
            try manager.moveItem(at: staging, to: destination)
        }

        let installation = StudyLocalASRInstallation(
            id: model.id,
            filename: model.filename,
            bytes: model.bytes,
            sha256: model.sha256
        )
        try JSONEncoder().encode(installation).write(to: metadataURL, options: .atomic)

        let entries = (try? manager.contentsOfDirectory(atPath: directory.path)) ?? []
        for entry in entries where entry.hasSuffix(".bin") && !entry.hasPrefix(".installing-") && entry != model.filename {
            try? manager.removeItem(at: directory.appendingPathComponent(entry))
        }
        return installation
    }

    func remove() throws {
        if FileManager.default.fileExists(atPath: directory.path) {
            try FileManager.default.removeItem(at: directory)
        }
    }
}

actor StudyLocalWhisperEngine {
    private static let idleUnloadSeconds: UInt64 = 45
    private static let maxSampleCount = 16_000 * 60

    #if canImport(whisper)
    private var context: OpaquePointer?
    #endif
    private var loadedModelPath: String?
    private var idleUnloadTask: Task<Void, Never>?

    deinit {
        #if canImport(whisper)
        if let context {
            whisper_free(context)
        }
        #endif
    }

    func unload() {
        idleUnloadTask?.cancel()
        idleUnloadTask = nil
        #if canImport(whisper)
        if let context {
            whisper_free(context)
            self.context = nil
        }
        #endif
        loadedModelPath = nil
    }

    func transcribe(audioURL: URL, modelURL: URL) throws -> String {
        #if canImport(whisper)
        idleUnloadTask?.cancel()
        idleUnloadTask = nil
        defer { scheduleIdleUnload() }

        let samples = try Self.decodePCM16kMono(from: audioURL)
        let ctx = try loadContext(at: modelURL)

        var params = whisper_full_default_params(WHISPER_SAMPLING_GREEDY)
        params.print_realtime = false
        params.print_progress = false
        params.print_timestamps = false
        params.print_special = false
        params.translate = false
        params.no_context = true
        params.no_timestamps = true
        params.single_segment = false
        params.offset_ms = 0
        params.n_threads = Int32(max(1, min(6, ProcessInfo.processInfo.processorCount - 2)))

        let status: Int32 = "he".withCString { language in
            params.language = language
            return samples.withUnsafeBufferPointer { buffer in
                guard let baseAddress = buffer.baseAddress else { return -1 }
                return whisper_full(ctx, params, baseAddress, Int32(buffer.count))
            }
        }
        guard status == 0 else {
            throw StudyLocalASRError.transcriptionFailed
        }

        let segmentCount = whisper_full_n_segments(ctx)
        var segments: [String] = []
        segments.reserveCapacity(Int(max(0, segmentCount)))
        for index in 0 ..< segmentCount {
            if let textPtr = whisper_full_get_segment_text(ctx, index) {
                let piece = String(cString: textPtr).trimmingCharacters(in: .whitespacesAndNewlines)
                if !piece.isEmpty { segments.append(piece) }
            }
        }
        return segments.joined(separator: " ")
        #else
        throw StudyLocalASRError.engineUnavailable
        #endif
    }

    #if canImport(whisper)
    private func loadContext(at modelURL: URL) throws -> OpaquePointer {
        if let context, loadedModelPath == modelURL.path {
            return context
        }
        if let context {
            whisper_free(context)
            self.context = nil
            loadedModelPath = nil
        }
        var params = whisper_context_default_params()
        #if targetEnvironment(simulator)
        params.use_gpu = false
        #else
        params.use_gpu = true
        params.flash_attn = true
        #endif
        guard let created = whisper_init_from_file_with_params(modelURL.path, params) else {
            throw StudyLocalASRError.modelLoadFailed
        }
        self.context = created
        self.loadedModelPath = modelURL.path
        return created
    }
    #endif

    private func scheduleIdleUnload() {
        idleUnloadTask?.cancel()
        idleUnloadTask = Task { [weak self] in
            try? await Task.sleep(nanoseconds: Self.idleUnloadSeconds * 1_000_000_000)
            guard !Task.isCancelled else { return }
            await self?.unload()
        }
    }

    static func decodePCM16kMono(from audioURL: URL) throws -> [Float] {
        let inputFile: AVAudioFile
        do {
            inputFile = try AVAudioFile(forReading: audioURL)
        } catch {
            throw StudyLocalASRError.invalidAudio
        }
        let inputFormat = inputFile.processingFormat
        guard let outputFormat = AVAudioFormat(commonFormat: .pcmFormatFloat32, sampleRate: 16_000, channels: 1, interleaved: false),
              let converter = AVAudioConverter(from: inputFormat, to: outputFormat)
        else {
            throw StudyLocalASRError.invalidAudio
        }

        let inputChunkCapacity: AVAudioFrameCount = 4096
        guard let inputBuffer = AVAudioPCMBuffer(pcmFormat: inputFormat, frameCapacity: inputChunkCapacity) else {
            throw StudyLocalASRError.invalidAudio
        }
        let outputChunkCapacity: AVAudioFrameCount = 4096
        guard let outputBuffer = AVAudioPCMBuffer(pcmFormat: outputFormat, frameCapacity: outputChunkCapacity) else {
            throw StudyLocalASRError.invalidAudio
        }

        var samples: [Float] = []
        let estimatedFrames = Int(Double(inputFile.length) * (16_000.0 / max(1.0, inputFormat.sampleRate))) + 1024
        samples.reserveCapacity(min(estimatedFrames, maxSampleCount))

        var reachedEOF = false
        var readFailed = false

        while true {
            var convertError: NSError?
            outputBuffer.frameLength = outputChunkCapacity
            let status = converter.convert(to: outputBuffer, error: &convertError) { _, outStatus in
                if reachedEOF {
                    outStatus.pointee = .endOfStream
                    return nil
                }
                let remainingFrames = inputFile.length - inputFile.framePosition
                if remainingFrames <= 0 {
                    reachedEOF = true
                    outStatus.pointee = .endOfStream
                    return nil
                }
                let framesToRead = AVAudioFrameCount(min(Int64(inputChunkCapacity), remainingFrames))
                do {
                    inputBuffer.frameLength = 0
                    try inputFile.read(into: inputBuffer, frameCount: framesToRead)
                    if inputBuffer.frameLength == 0 {
                        reachedEOF = true
                        outStatus.pointee = .endOfStream
                        return nil
                    }
                    outStatus.pointee = .haveData
                    return inputBuffer
                } catch {
                    reachedEOF = true
                    readFailed = true
                    outStatus.pointee = .endOfStream
                    return nil
                }
            }

            if readFailed || status == .error || convertError != nil {
                throw StudyLocalASRError.invalidAudio
            }

            let count = Int(outputBuffer.frameLength)
            if count > 0, let channelData = outputBuffer.floatChannelData?[0] {
                let remaining = maxSampleCount - samples.count
                if remaining > 0 {
                    let take = min(count, remaining)
                    samples.append(contentsOf: UnsafeBufferPointer(start: channelData, count: take))
                }
                if samples.count >= maxSampleCount {
                    break
                }
            }

            if status == .endOfStream || (reachedEOF && count == 0) {
                break
            }
        }

        guard !samples.isEmpty else {
            throw StudyLocalASRError.invalidAudio
        }
        return samples
    }
}

@MainActor
@Observable final class StudyLocalASRManager: NSObject, URLSessionDownloadDelegate {
    enum State: Equatable {
        case notDownloaded
        case downloading(progress: Double, bytesWritten: Int64, totalBytes: Int64)
        case verifying
        case installed(bytes: Int64)
    }

    static let shared = StudyLocalASRManager()
    static let sessionID = "com.xxm666.alef.local-asr"
    private static let sourceIndexKey = "alef.localASR.downloadSourceIndex"

    @ObservationIgnored nonisolated let model: StudyLocalASRModel = .ivritTurboQ5
    private(set) var state: State = .notDownloaded
    private(set) var errorMessage: String?

    var isInstalled: Bool {
        if case .installed = state { return true }
        return false
    }

    var isBusy: Bool {
        switch state {
        case .downloading, .verifying: true
        case .notDownloaded, .installed: false
        }
    }

    nonisolated private let storage: StudyLocalASRStorage
    @ObservationIgnored private let engine = StudyLocalWhisperEngine()
    private static let activeTaskKey = "alef.localASR.activeTaskID"
    @ObservationIgnored private var activeTaskID: Int? {
        didSet { UserDefaults.standard.set(activeTaskID ?? 0, forKey: Self.activeTaskKey) }
    }
    @ObservationIgnored private var pendingInstallations = 0
    @ObservationIgnored private var verification: Task<URL, Error>?
    @ObservationIgnored private var finishedEvents = false
    @ObservationIgnored private var lastProgressUpdate: ContinuousClock.Instant?
    @ObservationIgnored private var backgroundCompletion: (() -> Void)?
    @ObservationIgnored private var hasConnected = false
    @ObservationIgnored private lazy var session: URLSession = {
        let configuration = URLSessionConfiguration.background(withIdentifier: Self.sessionID)
        configuration.sessionSendsLaunchEvents = true
        return URLSession(configuration: configuration, delegate: self, delegateQueue: nil)
    }()

    private override init() {
        let dir = URL.applicationSupportDirectory.appendingPathComponent("LocalASR", isDirectory: true)
        self.storage = StudyLocalASRStorage(directory: dir)
        activeTaskID = UserDefaults.standard.object(forKey: Self.activeTaskKey) as? Int
        super.init()
        if let installed = storage.installedModel(matching: model) {
            state = .installed(bytes: installed.bytes)
        }
        _ = NotificationCenter.default.addObserver(
            forName: UIApplication.didReceiveMemoryWarningNotification,
            object: nil,
            queue: .main
        ) { [weak self] _ in
            guard let self else { return }
            Task { await self.engine.unload() }
        }
        connectIfNeeded()
    }

    func handleBackgroundEvents(completion: @escaping () -> Void) {
        backgroundCompletion = completion
        connectIfNeeded()
        finishBackgroundEventsIfReady()
    }

    private func finishBackgroundEventsIfReady() {
        guard finishedEvents, pendingInstallations == 0, let completion = backgroundCompletion else { return }
        finishedEvents = false
        backgroundCompletion = nil
        completion()
    }

    // A pre-upgrade background task may complete before getAllTasks returns.
    // A persisted zero means we explicitly retired the previous task.
    private func ownsDownload(_ id: Int) -> Bool {
        guard !isInstalled else { return false }
        if activeTaskID == nil, UserDefaults.standard.object(forKey: Self.activeTaskKey) == nil {
            activeTaskID = id
        }
        return activeTaskID == id
    }

    private func connectIfNeeded() {
        guard !hasConnected else { return }
        hasConnected = true
        session.getAllTasks { [weak self] tasks in
            let running = tasks.first { $0.state == .running || $0.state == .suspended }
            let taskID = running?.taskIdentifier
            let written = running?.countOfBytesReceived ?? 0
            DispatchQueue.main.async { [weak self] in
                guard let self, let taskID, !self.isBusy, self.ownsDownload(taskID) else { return }
                let fraction = min(1, max(0, Double(written) / Double(self.model.bytes)))
                self.state = .downloading(progress: fraction, bytesWritten: written, totalBytes: self.model.bytes)
            }
        }
    }

    func startDownload() {
        guard !isBusy, !isInstalled else { return }
        errorMessage = nil
        startDownload(sourceIndex: 0)
    }

    private func startDownload(sourceIndex: Int) {
        guard model.downloadURLs.indices.contains(sourceIndex) else {
            activeTaskID = nil
            state = .notDownloaded
            errorMessage = studyL10n("模型下载失败，请检查网络后重试。")
            return
        }
        UserDefaults.standard.set(sourceIndex, forKey: Self.sourceIndexKey)
        let url = model.downloadURLs[sourceIndex]
        let task = session.downloadTask(with: url)
        activeTaskID = task.taskIdentifier
        lastProgressUpdate = nil
        state = .downloading(progress: 0, bytesWritten: 0, totalBytes: model.bytes)
        task.resume()
    }

    func cancelDownload() {
        let targetID = activeTaskID
        activeTaskID = nil
        verification?.cancel()
        verification = nil
        lastProgressUpdate = nil
        errorMessage = nil
        if !isInstalled { state = .notDownloaded }
        guard let targetID, targetID > 0 else { return }
        session.getAllTasks { tasks in
            for task in tasks where task.taskIdentifier == targetID {
                task.cancel()
            }
        }
    }

    func removeModel() async {
        cancelDownload()
        await engine.unload()
        do {
            try storage.remove()
            errorMessage = nil
            state = .notDownloaded
        } catch {
            errorMessage = studyL10n("暂时无法删除本地模型文件。")
        }
    }

    func unloadEngine() {
        Task { await engine.unload() }
    }

    func transcribe(recording: URL, expected: String, acceptedSpellings: [String] = []) async throws -> StudyAITranscript {
        guard let installed = storage.installedModel(matching: model) else {
            state = .notDownloaded
            throw StudyLocalASRError.notDownloaded
        }
        let modelURL = storage.modelURL(for: installed.filename)
        let rawText = try await engine.transcribe(audioURL: recording, modelURL: modelURL)
        return try StudyAITranscript(text: rawText, expected: expected, acceptedSpellings: acceptedSpellings)
    }

    private func handleDownloadFailure(taskID: Int, message: String, allowFallback: Bool) {
        guard ownsDownload(taskID) else { return }
        activeTaskID = nil
        lastProgressUpdate = nil
        let currentIndex = UserDefaults.standard.integer(forKey: Self.sourceIndexKey)
        let nextIndex = currentIndex + 1
        if allowFallback && model.downloadURLs.indices.contains(nextIndex) {
            startDownload(sourceIndex: nextIndex)
            return
        }
        state = storage.installedModel(matching: model).map { .installed(bytes: $0.bytes) } ?? .notDownloaded
        errorMessage = message
    }

    nonisolated func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask,
                                didWriteData bytesWritten: Int64, totalBytesWritten: Int64,
                                totalBytesExpectedToWrite: Int64) {
        let id = downloadTask.taskIdentifier
        let expectedBytes = model.bytes
        DispatchQueue.main.async {
            guard self.ownsDownload(id), self.state != .verifying else { return }
            if totalBytesWritten > expectedBytes {
                downloadTask.cancel()
                self.handleDownloadFailure(taskID: id, message: StudyLocalASRError.invalidDownload.localizedDescription, allowFallback: true)
                return
            }
            let total = totalBytesExpectedToWrite > 0 ? totalBytesExpectedToWrite : expectedBytes
            let fraction = min(1, max(0, Double(totalBytesWritten) / Double(total)))
            let now = ContinuousClock.now
            if fraction < 1, let previous = self.lastProgressUpdate,
               previous.duration(to: now) < .milliseconds(250) { return }
            self.lastProgressUpdate = now
            self.state = .downloading(progress: fraction, bytesWritten: totalBytesWritten, totalBytes: total)
        }
    }

    nonisolated func urlSession(_ session: URLSession, downloadTask: URLSessionDownloadTask,
                                didFinishDownloadingTo location: URL) {
        let id = downloadTask.taskIdentifier
        let model = self.model
        let storage = self.storage
        guard let http = downloadTask.response as? HTTPURLResponse,
              (200 ... 299).contains(http.statusCode),
              http.url?.scheme == "https"
        else {
            let status = (downloadTask.response as? HTTPURLResponse)?.statusCode
            let msg = status.map { studyL10n("模型下载失败（HTTP %lld），请重试。", $0) } ?? studyL10n("未收到有效的模型下载响应。")
            DispatchQueue.main.async {
                self.handleDownloadFailure(taskID: id, message: msg, allowFallback: true)
            }
            return
        }

        let pendingFile = FileManager.default.temporaryDirectory
            .appendingPathComponent("alef-asr-download-\(UUID().uuidString).bin")
        do {
            try FileManager.default.moveItem(at: location, to: pendingFile)
        } catch {
            DispatchQueue.main.async {
                self.handleDownloadFailure(taskID: id, message: studyL10n("本地模型保存失败，请检查设备剩余空间后重试。"), allowFallback: false)
            }
            return
        }

        // The serial delegate queue submits this before urlSessionDidFinishEvents.
        DispatchQueue.main.async {
            guard self.ownsDownload(id), self.state != .verifying else {
                try? FileManager.default.removeItem(at: pendingFile)
                return
            }
            self.state = .verifying
            self.pendingInstallations += 1
            let verification = Task.detached(priority: .userInitiated) {
                defer { try? FileManager.default.removeItem(at: pendingFile) }
                return try storage.stage(from: pendingFile, model: model, moveSource: true)
            }
            self.verification = verification
            Task { @MainActor in
                defer {
                    if self.verification == verification { self.verification = nil }
                    self.pendingInstallations -= 1
                    self.finishBackgroundEventsIfReady()
                }
                do {
                    let staging = try await verification.value
                    defer { try? FileManager.default.removeItem(at: staging) }
                    guard self.activeTaskID == id, self.verification == verification,
                          self.state == .verifying, !verification.isCancelled else { return }
                    let installed = try storage.commit(staging, model: model)
                    self.activeTaskID = nil
                    self.lastProgressUpdate = nil
                    self.errorMessage = nil
                    self.state = .installed(bytes: installed.bytes)
                } catch {
                    guard self.verification == verification, !verification.isCancelled else { return }
                    let failure = error as? StudyLocalASRError
                    let fallback = failure == .invalidDownload || failure == .verificationFailed
                    let message = failure?.localizedDescription ?? studyL10n("本地模型保存失败，请检查设备剩余空间后重试。")
                    self.handleDownloadFailure(taskID: id, message: message, allowFallback: fallback)
                }
            }
        }
    }

    nonisolated func urlSession(_ session: URLSession, task: URLSessionTask, didCompleteWithError error: Error?) {
        guard let error else { return }
        let nsError = error as NSError
        if nsError.domain == NSURLErrorDomain && nsError.code == NSURLErrorCancelled {
            return
        }
        let id = task.taskIdentifier
        let message = studyL10n("模型下载连接失败（%lld），请检查网络后重试。", nsError.code)
        DispatchQueue.main.async {
            self.handleDownloadFailure(taskID: id, message: message, allowFallback: true)
        }
    }

    nonisolated func urlSessionDidFinishEvents(forBackgroundURLSession session: URLSession) {
        DispatchQueue.main.async {
            self.finishedEvents = true
            self.finishBackgroundEventsIfReady()
        }
    }
}
