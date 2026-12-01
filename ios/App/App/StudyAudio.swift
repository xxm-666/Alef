import AVFAudio
import SwiftUI
import UIKit

@MainActor
final class StudyAudio: NSObject, ObservableObject, AVAudioPlayerDelegate, AVSpeechSynthesizerDelegate {
    enum Feedback: String { case correct, wrong, flip }

    // Keep delegate arguments alive until their identity is checked on the main actor.
    private struct PlaybackCallback<Object: AnyObject>: @unchecked Sendable {
        let object: Object
    }

    private let recordings: [String: String]
    private let courseAudio: StudyCourseAudioPacks?
    private let synthesizer = AVSpeechSynthesizer()
    private var player: AVAudioPlayer?
    private var feedbackPlayer: AVAudioPlayer?
    private var utterance: AVSpeechUtterance?
    private var sessionActive = false
    private(set) var playbackScope: UUID?
    private(set) var playbackCancellationID = UUID()

    @Published private(set) var playbackError: String?
    @Published private(set) var playingPronunciation: String?
    private var pronunciationCompletions: [CheckedContinuation<Void, Never>] = []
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
               scope: UUID, recordingKey: String? = nil) {
        beginPlayback(in: scope)
        stopPronunciation()
        playbackError = nil
        let safeRate = min(1.5, max(0.5, rate.isFinite ? rate : 1))
        do {
            try activateSession()

            let recordingFirst = prefersRecordings || bundledOnly
            let includeDownloaded = !bundledOnly || allowDownloadedRecording
            if recordingFirst, playRecording(text, rate: safeRate, includeDownloaded: includeDownloaded, recordingKey: recordingKey) { return }
            if recordingFirst, includeDownloaded, let clip = downloadedLibraryAudio[text.trimmingCharacters(in: .whitespacesAndNewlines)],
               !hasDownloadedRecording(for: text) {
                courseAudio?.enqueueAutomaticDownloads([clip.packID], prioritize: true)
            }
            let canSynthesize = !bundledOnly || referenceRecordingURL(for: text) == nil
            if canSynthesize, let hebrewVoice = AVSpeechSynthesisVoice(language: "he-IL") {
                let spoken = AVSpeechUtterance(string: text)
                spoken.voice = hebrewVoice
                spoken.rate = min(AVSpeechUtteranceMaximumSpeechRate, max(AVSpeechUtteranceMinimumSpeechRate,
                    AVSpeechUtteranceDefaultSpeechRate * Float(safeRate)))
                utterance = spoken
                playingPronunciation = text
                synthesizer.speak(spoken)
                return
            }
            if !recordingFirst, playRecording(text, rate: safeRate, includeDownloaded: includeDownloaded, recordingKey: recordingKey) { return }
            playbackError = !canSynthesize
                ? "无法播放此发音的内置音频。"
                : "没有可播放的希伯来语音频。可在 iOS 的辅助功能语音设置中下载希伯来语。"
            releaseSessionIfIdle()
        } catch {
            playbackError = "暂时无法播放发音。请重试，或到「我的」查看发音设置。"
            releaseSessionIfIdle()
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

    private func playRecording(_ text: String, rate: Double, includeDownloaded: Bool, recordingKey: String?) -> Bool {
        let contextual = includeDownloaded ? recordingKey.flatMap { courseAudio?.recordingURL(for: $0) } : nil
        let reference = referenceRecordingURL(for: text, includeDownloaded: includeDownloaded)
        for url in [contextual, reference].compactMap({ $0 }) {
            guard let recording = try? AVAudioPlayer(contentsOf: url) else { continue }
            recording.enableRate = true
            recording.rate = Float(rate)
            recording.delegate = self
            guard recording.play() else { continue }
            player = recording
            playingPronunciation = text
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
        releaseSessionIfIdle()
    }

    func stop(scope: UUID) {
        guard playbackScope == scope else { return }
        stop()
    }

    func waitForPronunciationToFinish(scope: UUID) async {
        guard playbackScope == scope, playingPronunciation != nil else { return }
        await withCheckedContinuation { continuation in
            pronunciationCompletions.append(continuation)
        }
    }

    private func beginPlayback(in scope: UUID) {
        if let playbackScope, playbackScope != scope { stop() }
        playbackScope = scope
    }

    private func resumePronunciationCompletions() {
        guard !pronunciationCompletions.isEmpty else { return }
        let continuations = pronunciationCompletions
        pronunciationCompletions.removeAll()
        for continuation in continuations {
            continuation.resume()
        }
    }

    private func stopPronunciation() {
        let current = player
        let hadUtterance = utterance != nil
        player = nil
        utterance = nil
        playingPronunciation = nil
        current?.stop()
        if hadUtterance || synthesizer.isSpeaking { synthesizer.stopSpeaking(at: .immediate) }
        resumePronunciationCompletions()
    }

    private func activateSession() throws {
        let session = AVAudioSession.sharedInstance()
        if !sessionActive || session.category != .playback || session.categoryOptions != .mixWithOthers {
            try session.setCategory(.playback, options: .mixWithOthers)
        }
        try session.setActive(true)
        sessionActive = true
    }

    private func releaseSessionIfIdle() {
        guard sessionActive, player == nil, utterance == nil, feedbackPlayer == nil else { return }
        sessionActive = false
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    func dismissError() {
        playbackError = nil
    }

    @objc nonisolated private func interrupted(_ notification: Notification) {
        guard let type = notification.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt,
              type == AVAudioSession.InterruptionType.began.rawValue else { return }
        DispatchQueue.main.async { self.stop() }
    }

    nonisolated func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        let completed = PlaybackCallback(object: player)
        DispatchQueue.main.async {
            if self.player === completed.object {
                self.player = nil
                self.playingPronunciation = nil
                if !flag { self.playbackError = "录音播放失败。" }
                self.resumePronunciationCompletions()
            } else if self.feedbackPlayer === completed.object {
                self.feedbackPlayer = nil
            }
            self.releaseSessionIfIdle()
        }
    }

    nonisolated func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
        audioPlayerDidFinishPlaying(player, successfully: false)
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didFinish utterance: AVSpeechUtterance) {
        let completed = PlaybackCallback(object: utterance)
        DispatchQueue.main.async {
            guard self.utterance === completed.object else { return }
            self.utterance = nil
            self.playingPronunciation = nil
            self.resumePronunciationCompletions()
            self.releaseSessionIfIdle()
        }
    }

    nonisolated func speechSynthesizer(_ synthesizer: AVSpeechSynthesizer, didCancel utterance: AVSpeechUtterance) {
        speechSynthesizer(synthesizer, didFinish: utterance)
    }
}
