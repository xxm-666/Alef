import AVFAudio
import Observation
import UIKit

@MainActor
@Observable
final class StudyAudio: NSObject, AVAudioPlayerDelegate, AVSpeechSynthesizerDelegate {
    enum Feedback: String { case correct, wrong, flip }

    @Observable
    final class PlaybackIndicator {
        fileprivate(set) var playingText: String?
    }

    // Opened players are configured on the main actor after transfer. Delegate
    // callbacks retain their argument until its identity is checked on that actor.
    private struct PlaybackObject<Object: AnyObject>: @unchecked Sendable {
        let object: Object
    }

    private static let recordingQueue = DispatchQueue(label: "alef.open-pronunciation", qos: .userInitiated)

    private let recordings: [String: String]
    private let courseAudio: StudyCourseAudioPacks?
    private let synthesizer = AVSpeechSynthesizer()
    private static var sharedSessionEpoch: UInt64 = 0

    static func invalidateSharedSession() {
        sharedSessionEpoch &+= 1
    }

    @ObservationIgnored private var player: AVAudioPlayer?
    @ObservationIgnored private var feedbackPlayer: AVAudioPlayer?
    @ObservationIgnored private var utterance: AVSpeechUtterance?
    @ObservationIgnored private var activatedSessionEpoch: UInt64?
    @ObservationIgnored private var idleSessionRelease: Task<Void, Never>?

    var hasActivePlaybackSession: Bool {
        activatedSessionEpoch != nil && activatedSessionEpoch == Self.sharedSessionEpoch
    }
    @ObservationIgnored private var pronunciationTask: Task<Void, Never>?
    @ObservationIgnored private var pronunciationID: UUID?
    @ObservationIgnored private var playbackIndicator: PlaybackIndicator?
    private(set) var playbackScope: UUID?
    @ObservationIgnored private(set) var playbackCancellationID = UUID()

    private(set) var playbackError: String?
    private(set) var playingPronunciation: String?
    @ObservationIgnored private var pronunciationCompletions: [CheckedContinuation<Void, Never>] = []
    var prefersRecordings = true
    var feedbackEnabled = true
    var hapticsEnabled = true

    private let downloadedLibraryAudio: [String: StudyDownloadedLibraryClip]

    init(recordings: [String: String], courseAudio: StudyCourseAudioPacks? = nil,
         downloadedLibraryAudio: [String: StudyDownloadedLibraryClip] = [:]) {
        self.recordings = recordings
        self.courseAudio = courseAudio
        self.downloadedLibraryAudio = downloadedLibraryAudio
        super.init()
        synthesizer.delegate = self
        synthesizer.usesApplicationAudioSession = true
        NotificationCenter.default.addObserver(self, selector: #selector(interrupted(_:)),
                                               name: AVAudioSession.interruptionNotification, object: nil)
    }

    func speak(_ text: String, rate: Double, bundledOnly: Bool = false, allowDownloadedRecording: Bool = false,
               scope: UUID, recordingKey: String? = nil, indicator: PlaybackIndicator? = nil) {
        beginPlayback(in: scope)
        stopPronunciation()
        dismissError()
        pronunciationID = UUID()
        playbackIndicator = indicator
        let safeRate = min(1.5, max(0.5, rate.isFinite ? rate : 1))
        let recordingFirst = prefersRecordings || bundledOnly
        let includeDownloaded = !bundledOnly || allowDownloadedRecording
        let contextual = includeDownloaded ? recordingKey.flatMap { courseAudio?.recordingURL(for: $0) } : nil
        let reference = referenceRecordingURL(for: text, includeDownloaded: includeDownloaded)
        let urls = [contextual, reference].compactMap { $0 }
        let canSynthesize = !bundledOnly || referenceRecordingURL(for: text) == nil
        pronunciationTask = Task { [weak self] in
            guard let self, !Task.isCancelled else { return }
            await self.startPronunciation(text, rate: safeRate, urls: urls, recordingFirst: recordingFirst,
                                          includeDownloaded: includeDownloaded, canSynthesize: canSynthesize)
        }
    }

    private func startPronunciation(_ text: String, rate: Double, urls: [URL], recordingFirst: Bool,
                                    includeDownloaded: Bool, canSynthesize: Bool) async {
        defer {
            // A canceled request may resume after its replacement has started.
            if !Task.isCancelled {
                pronunciationTask = nil
                if player == nil, utterance == nil {
                    finishPronunciation()
                    releaseSessionIfIdle()
                }
            }
        }
        do {
            if recordingFirst, try await playRecording(urls, text: text, rate: rate) { return }
            if recordingFirst, includeDownloaded, let clip = downloadedLibraryAudio[text.trimmingCharacters(in: .whitespacesAndNewlines)],
               !hasDownloadedRecording(for: text) {
                courseAudio?.enqueueAutomaticDownloads([clip.packID], prioritize: true)
            }
            if canSynthesize, let hebrewVoice = AVSpeechSynthesisVoice(language: "he-IL") {
                try activateSession()
                let spoken = AVSpeechUtterance(string: text)
                spoken.voice = hebrewVoice
                spoken.rate = min(AVSpeechUtteranceMaximumSpeechRate, max(AVSpeechUtteranceMinimumSpeechRate,
                    AVSpeechUtteranceDefaultSpeechRate * Float(rate)))
                utterance = spoken
                markPronunciationPlaying(text)
                synthesizer.speak(spoken)
                return
            }
            if !recordingFirst, try await playRecording(urls, text: text, rate: rate) { return }
            playbackError = !canSynthesize
                ? studyL10n("无法播放此发音的内置音频。")
                : studyL10n("没有可播放的希伯来语音频。可在 iOS 的辅助功能语音设置中下载希伯来语。")
        } catch is CancellationError {
            return
        } catch {
            playbackError = studyL10n("暂时无法播放发音。请重试，或到「我的」查看发音设置。")
        }
    }

    func referenceRecordingURL(for text: String, includeDownloaded: Bool = false) -> URL? {
        let key = text.trimmingCharacters(in: .whitespacesAndNewlines)
        if let asset = recordings[key] {
            return Bundle.main.resourceURL?.appendingPathComponent("StudyAssets", isDirectory: true).appendingPathComponent(asset)
        }
        return includeDownloaded ? courseAudio?.recordingURL(for: key, matching: downloadedLibraryAudio[key]?.filename) : nil
    }

    func hasDownloadedRecording(for text: String) -> Bool {
        let key = text.trimmingCharacters(in: .whitespacesAndNewlines)
        return courseAudio?.recordingURL(for: key, matching: downloadedLibraryAudio[key]?.filename) != nil
    }

    private func playRecording(_ urls: [URL], text: String, rate: Double) async throws -> Bool {
        for url in urls {
            try Task.checkCancellation()
            let opened: PlaybackObject<AVAudioPlayer>? = await withCheckedContinuation { continuation in
                Self.recordingQueue.async {
                    let player = try? AVAudioPlayer(contentsOf: url)
                    continuation.resume(returning: player.map { PlaybackObject(object: $0) })
                }
            }
            try Task.checkCancellation()
            guard let recording = opened?.object else { continue }
            try activateSession()
            recording.enableRate = true
            recording.rate = Float(rate)
            recording.delegate = self
            guard recording.play() else { continue }
            player = recording
            markPronunciationPlaying(text)
            return true
        }
        return false
    }

    func playFeedback(_ kind: Feedback, scope: UUID) {
        triggerHaptic(for: kind)
        guard feedbackEnabled, let url = Bundle.main.url(forResource: kind.rawValue, withExtension: "wav", subdirectory: "StudyAssets/audio"),
              let feedback = try? AVAudioPlayer(contentsOf: url) else { return }
        beginPlayback(in: scope)
        do {
            try activateSession()
            feedbackPlayer?.stop()
            feedbackPlayer = nil
            feedback.delegate = self
            if feedback.play() { feedbackPlayer = feedback }
            releaseSessionIfIdle()
        } catch {
            releaseSessionIfIdle()
        }
    }

    func playSelectionHaptic() {
        guard hapticsEnabled else { return }
        let generator = UISelectionFeedbackGenerator()
        generator.selectionChanged()
    }

    func playStrokeHaptic() {
        guard hapticsEnabled else { return }
        let generator = UIImpactFeedbackGenerator(style: .soft)
        generator.impactOccurred()
    }

    private func triggerHaptic(for kind: Feedback) {
        guard hapticsEnabled else { return }
        switch kind {
        case .correct:
            UINotificationFeedbackGenerator().notificationOccurred(.success)
        case .wrong:
            UINotificationFeedbackGenerator().notificationOccurred(.error)
        case .flip:
            UIImpactFeedbackGenerator(style: .light).impactOccurred()
        }
    }

    func stop() {
        playbackCancellationID = UUID()
        playbackScope = nil
        stopPronunciation()
        feedbackPlayer?.stop()
        feedbackPlayer = nil
        releaseSessionIfIdle(immediately: true)
    }

    func stop(scope: UUID) {
        guard playbackScope == scope else { return }
        stop()
    }

    @discardableResult
    func waitForPronunciationToFinish(scope: UUID) async -> Bool {
        guard playbackScope == scope, let pronunciationID else { return false }
        if pronunciationTask != nil || playingPronunciation != nil {
            await withCheckedContinuation { continuation in
                pronunciationCompletions.append(continuation)
            }
        }
        return !Task.isCancelled && self.pronunciationID == pronunciationID
    }

    private func beginPlayback(in scope: UUID) {
        if let playbackScope, playbackScope != scope { stop() }
        playbackScope = scope
        idleSessionRelease?.cancel()
        idleSessionRelease = nil
    }

    private func stopPronunciation() {
        pronunciationTask?.cancel()
        pronunciationTask = nil
        pronunciationID = nil
        let current = player
        let hadUtterance = utterance != nil
        player = nil
        utterance = nil
        current?.stop()
        if hadUtterance || synthesizer.isSpeaking { synthesizer.stopSpeaking(at: .immediate) }
        finishPronunciation()
    }

    private func markPronunciationPlaying(_ text: String) {
        playingPronunciation = text
        playbackIndicator?.playingText = text
    }

    private func finishPronunciation() {
        if playingPronunciation != nil { playingPronunciation = nil }
        if let playbackIndicator, playbackIndicator.playingText != nil { playbackIndicator.playingText = nil }
        playbackIndicator = nil
        let continuations = pronunciationCompletions
        pronunciationCompletions.removeAll()
        for continuation in continuations {
            continuation.resume()
        }
    }

    private func activateSession() throws {
        let session = AVAudioSession.sharedInstance()
        let matchesPlayback = session.category == .playback && session.categoryOptions == .mixWithOthers
        if hasActivePlaybackSession, matchesPlayback { return }
        if !matchesPlayback {
            try session.setCategory(.playback, options: .mixWithOthers)
        }
        try session.setActive(true)
        Self.sharedSessionEpoch &+= 1
        activatedSessionEpoch = Self.sharedSessionEpoch
    }

    private func releaseSessionIfIdle(immediately: Bool = false) {
        guard pronunciationTask == nil, player == nil, utterance == nil, feedbackPlayer == nil else { return }
        guard hasActivePlaybackSession else {
            idleSessionRelease?.cancel()
            idleSessionRelease = nil
            activatedSessionEpoch = nil
            return
        }
        if immediately {
            idleSessionRelease?.cancel()
            idleSessionRelease = nil
            activatedSessionEpoch = nil
            Self.sharedSessionEpoch &+= 1
            try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
        } else if idleSessionRelease == nil {
            // Reuse the session across the short pauses between dialogue lines.
            idleSessionRelease = Task { [weak self] in
                do {
                    try await Task.sleep(for: .milliseconds(500))
                } catch {
                    return
                }
                guard !Task.isCancelled else { return }
                self?.releaseSessionIfIdle(immediately: true)
            }
        }
    }

    func dismissError() {
        if playbackError != nil { playbackError = nil }
    }

    @objc nonisolated private func interrupted(_ notification: Notification) {
        guard let type = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
              type == AVAudioSession.InterruptionType.began.rawValue else { return }
        DispatchQueue.main.async {
            Self.invalidateSharedSession()
            self.activatedSessionEpoch = nil
            self.stop()
        }
    }

    nonisolated func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        let completed = PlaybackObject(object: player)
        DispatchQueue.main.async {
            if self.player === completed.object {
                self.player = nil
                if !flag { self.playbackError = studyL10n("录音播放失败。") }
                self.finishPronunciation()
            } else if self.feedbackPlayer === completed.object {
                self.feedbackPlayer = nil
            } else {
                return
            }
            self.releaseSessionIfIdle()
        }
    }

    nonisolated func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
        audioPlayerDidFinishPlaying(player, successfully: false)
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        let completed = PlaybackObject(object: utterance)
        DispatchQueue.main.async {
            guard self.utterance === completed.object else { return }
            self.utterance = nil
            self.finishPronunciation()
            self.releaseSessionIfIdle()
        }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        speechSynthesizer(synthesizer, didFinish: utterance)
    }
}
