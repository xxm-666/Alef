import AVFAudio
import Foundation
import Observation
import SwiftUI
import UIKit

@MainActor
@Observable
final class StudyVoiceRecorder: NSObject, AVAudioRecorderDelegate, AVAudioPlayerDelegate {
    enum State: Equatable {
        case idle, recording, recorded, playing
    }

    private struct CallbackBox<Object: AnyObject>: @unchecked Sendable {
        let object: Object
    }

    static let maxRecordingDuration: TimeInterval = 10

    private(set) var state: State = .idle
    private(set) var permissionDenied = false
    private(set) var errorMessage: String?
    private(set) var recordingElapsed: TimeInterval = 0
    private(set) var lastRecordingDuration: TimeInterval?
    private(set) var waveformSamples: [CGFloat] = Array(repeating: 0.16, count: 24)

    private var recorder: AVAudioRecorder?
    @ObservationIgnored private var pendingCapture: UUID?
    @ObservationIgnored private var meteringTask: Task<Void, Never>?
    private var player: AVAudioPlayer?
    private var segmentPlayback: Task<Void, Never>?
    private(set) var playingSegment: Int?
    private var recordingURL: URL?

    var hasRecording: Bool {
        guard let recordingURL else { return false }
        return FileManager.default.fileExists(atPath: recordingURL.path)
    }

    var completedRecordingURL: URL? {
        state != .recording && hasRecording ? recordingURL : nil
    }

    func toggleRecording() async {
        if state == .recording {
            stopRecording()
        } else {
            await startRecording()
        }
    }

    func startRecording() async {
        guard pendingCapture == nil else { return }
        let capture = UUID()
        pendingCapture = capture
        defer {
            if pendingCapture == capture { pendingCapture = nil }
        }
        stopPlayback()
        errorMessage = nil

        let granted: Bool
        switch AVAudioApplication.shared.recordPermission {
        case .granted:
            granted = true
        case .denied:
            granted = false
        case .undetermined:
            granted = await AVAudioApplication.requestRecordPermission()
        @unknown default:
            granted = false
        }

        guard pendingCapture == capture else { return }
        permissionDenied = !granted
        guard granted else { return }

        deleteRecordingFile()
        state = .idle
        let url = FileManager.default.temporaryDirectory
            .appendingPathComponent("alef-shadow-\(UUID().uuidString).m4a")
        let settings: [String: Any] = [
            AVFormatIDKey: Int(kAudioFormatMPEG4AAC),
            AVSampleRateKey: 24_000,
            AVNumberOfChannelsKey: 1,
            AVEncoderAudioQualityKey: AVAudioQuality.medium.rawValue
        ]

        do {
            StudyAudio.invalidateSharedSession()
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playAndRecord, mode: .default, options: [.defaultToSpeaker])
            try session.setActive(true)
            let audioRecorder = try AVAudioRecorder(url: url, settings: settings)
            audioRecorder.delegate = self
            audioRecorder.isMeteringEnabled = true
            guard audioRecorder.record(forDuration: Self.maxRecordingDuration) else {
                errorMessage = studyL10n("无法开始录音，请重试。")
                releaseSession()
                return
            }
            recorder = audioRecorder
            recordingURL = url
            recordingElapsed = 0
            lastRecordingDuration = nil
            waveformSamples = Array(repeating: 0.16, count: 24)
            state = .recording
            startMetering()
        } catch {
            errorMessage = studyL10n("麦克风暂时不可用，请重试。")
            releaseSession()
        }
    }

    func stopRecording() {
        guard state == .recording, let recorder else { return }
        stopMetering()
        // Capture currentTime before stop() resets the recorder.
        let duration = recorder.currentTime
        recorder.stop()
        self.recorder = nil
        if duration < StudySpeechRhythm.minimumCaptureDuration {
            deleteRecordingFile()
            errorMessage = StudyRecordingIssue.tooShort.message
        } else {
            lastRecordingDuration = duration
            recordingElapsed = duration
        }
        state = hasRecording ? .recorded : .idle
        releaseSession()
    }

    func togglePlayback() {
        if state == .playing {
            stopPlayback()
        } else {
            playRecording()
        }
    }

    func playRecording() {
        guard state != .recording, let recordingURL, hasRecording else { return }
        errorMessage = nil
        do {
            StudyAudio.invalidateSharedSession()
            let session = AVAudioSession.sharedInstance()
            try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
            try session.setActive(true)
            let audioPlayer = try AVAudioPlayer(contentsOf: recordingURL)
            audioPlayer.delegate = self
            guard audioPlayer.play() else {
                errorMessage = studyL10n("无法播放跟读录音。")
                releaseSession()
                return
            }
            player = audioPlayer
            state = .playing
        } catch {
            errorMessage = studyL10n("无法播放跟读录音。")
            releaseSession()
        }
    }

    func stopPlayback() {
        segmentPlayback?.cancel()
        segmentPlayback = nil
        playingSegment = nil
        player?.stop()
        player = nil
        if state == .playing {
            state = hasRecording ? .recorded : .idle
            releaseSession()
        }
    }

    func toggleSegment(_ index: Int, segment: StudySoundSegment, referenceURL: URL) {
        let wasPlaying = playingSegment == index
        stopPlayback()
        guard !wasPlaying, let recording = completedRecordingURL else { return }
        playingSegment = index
        state = .playing
        errorMessage = nil
        segmentPlayback = Task { [weak self] in
            guard let self else { return }
            do {
                try Task.checkCancellation()
                StudyAudio.invalidateSharedSession()
                let session = AVAudioSession.sharedInstance()
                try session.setCategory(.playback, mode: .default, options: [.mixWithOthers])
                try session.setActive(true)
                try await playClip(referenceURL, range: segment.referenceRange)
                try await Task.sleep(for: .milliseconds(250))
                try await playClip(recording, range: segment.recordingRange)
            } catch {
                if !Task.isCancelled { errorMessage = "无法播放该段音频。" }
            }
            if !Task.isCancelled { stopPlayback() }
        }
    }

    private func playClip(_ url: URL, range: Range<Double>) async throws {
        try Task.checkCancellation()
        let clip = try AVAudioPlayer(contentsOf: url)
        let start = max(0, range.lowerBound)
        let end = min(clip.duration, range.upperBound)
        guard start < end else { throw CocoaError(.fileReadCorruptFile) }
        // This player is timed by segmentPlayback. Whole-recording playback uses the delegate.
        player = clip
        clip.currentTime = start
        guard clip.play() else { throw CocoaError(.fileReadUnknown) }
        try await Task.sleep(for: .seconds(end - start))
        clip.stop()
    }

    func pauseForReferencePlayback() {
        if state == .recording {
            stopRecording()
        } else if state == .playing {
            stopPlayback()
        }
    }

    func cleanup() {
        pendingCapture = nil
        if state == .recording { stopRecording() }
        stopPlayback()
        deleteRecordingFile()
        state = .idle
    }

    func interrupt() {
        pendingCapture = nil
        if state == .recording {
            stopRecording()
            if hasRecording {
                errorMessage = "录音已中断，可回放已有片段或重录。"
            }
        } else {
            stopPlayback()
        }
    }

    private func startMetering() {
        stopMetering()
        meteringTask = Task { [weak self] in
            while !Task.isCancelled {
                try? await Task.sleep(for: .milliseconds(80))
                guard !Task.isCancelled, let self, self.state == .recording, let recorder = self.recorder else { break }
                recorder.updateMeters()
                let power = recorder.averagePower(forChannel: 0)
                let normalized = CGFloat(max(0.14, min(1.0, (power + 52) / 46)))
                var next = self.waveformSamples
                if !next.isEmpty { next.removeFirst() }
                next.append(normalized)
                self.waveformSamples = next
                self.recordingElapsed = min(Self.maxRecordingDuration, recorder.currentTime)
            }
        }
    }

    private func stopMetering() {
        meteringTask?.cancel()
        meteringTask = nil
    }

    private func deleteRecordingFile() {
        if let recordingURL {
            try? FileManager.default.removeItem(at: recordingURL)
        }
        recordingURL = nil
        recordingElapsed = 0
        lastRecordingDuration = nil
    }

    private func releaseSession() {
        StudyAudio.invalidateSharedSession()
        try? AVAudioSession.sharedInstance().setActive(false, options: .notifyOthersOnDeactivation)
    }

    nonisolated func audioRecorderDidFinishRecording(_ recorder: AVAudioRecorder, successfully flag: Bool) {
        let box = CallbackBox(object: recorder)
        Task { @MainActor in
            guard self.recorder === box.object else { return }
            self.stopMetering()
            self.recorder = nil
            if !flag {
                self.deleteRecordingFile()
                self.state = .idle
                self.errorMessage = "录音未能完整保存。"
            } else {
                if self.lastRecordingDuration == nil {
                    self.lastRecordingDuration = max(self.recordingElapsed, StudySpeechRhythm.minimumCaptureDuration)
                }
                self.state = self.hasRecording ? .recorded : .idle
            }
            self.releaseSession()
        }
    }

    nonisolated func audioPlayerDidFinishPlaying(_ player: AVAudioPlayer, successfully flag: Bool) {
        let box = CallbackBox(object: player)
        Task { @MainActor in
            guard self.player === box.object else { return }
            self.player = nil
            self.state = self.hasRecording ? .recorded : .idle
            if !flag { self.errorMessage = "跟读录音播放失败。" }
            self.releaseSession()
        }
    }

    nonisolated func audioPlayerDecodeErrorDidOccur(_ player: AVAudioPlayer, error: Error?) {
        audioPlayerDidFinishPlaying(player, successfully: false)
    }
}

struct StudySpeechRhythm {
    private static let windowDuration = 0.02
    static let minimumCaptureDuration: TimeInterval = 0.35
    private static let minimumSpeechWindows = 6
    private static let minimumRecordedSpeechWindows = 8
    private static let minimumPauseWindows = 7

    private let windows: [Bool]
    private let spectra: [[Float]]
    private let spectrumFrames: [Int]
    private let sourceFrameCount: Int
    private let lastSpeechFrame: Int
    private let noiseRatio: Float
    private let clippingRatio: Double

    private var speechDuration: Double {
        Double(windows.filter { $0 }.count) * Self.windowDuration
    }

    private var pauseCount: Int { Self.runs(in: windows, matching: false).count }

    var duration: Double { Double(windows.count) * Self.windowDuration }

    init?(levels: [Float], spectra: [[Float]] = [], clippingRatio: Double = 0, isRecording: Bool = false) {
        let minimumWindows = isRecording ? Self.minimumRecordedSpeechWindows : Self.minimumSpeechWindows
        let orderedLevels = levels.sorted()
        guard orderedLevels.count >= minimumWindows else { return nil }
        // Use a sustained loud level so long silence or a single click cannot set the threshold.
        let loudLevel = orderedLevels[orderedLevels.count - minimumWindows]
        guard loudLevel >= 0.004 else { return nil }
        let noiseFloor = orderedLevels[orderedLevels.count / 5]
        var threshold = max(0.002, loudLevel * 0.10)
        if isRecording {
            threshold = max(threshold, max(0.008, noiseFloor * 2.2))
        }
        let active = levels.map { $0 >= threshold }

        // Trim leading and trailing silence. Ignore isolated transients when finding the boundaries.
        let speech = Self.runs(in: active, matching: true).filter { $0.count >= 3 }
        guard let first = speech.first, let last = speech.last,
              speech.reduce(0, { $0 + $1.count }) >= minimumWindows else { return nil }
        let trimmed = Array(active[first.lowerBound..<last.upperBound])
        var normalized = Array(repeating: true, count: trimmed.count)
        for pause in Self.runs(in: trimmed, matching: false) where pause.count >= Self.minimumPauseWindows {
            for index in pause { normalized[index] = false }
        }
        windows = normalized
        sourceFrameCount = levels.count
        lastSpeechFrame = last.upperBound
        self.clippingRatio = clippingRatio
        // The quieter fifth of the clip is a noise proxy, only used when enough quiet frames exist.
        noiseRatio = noiseFloor / loudLevel
        let frames = spectra.count == levels.count
            ? (first.lowerBound..<last.upperBound).filter { active[$0] && !spectra[$0].isEmpty }
            : []
        spectrumFrames = frames
        self.spectra = frames.map { spectra[$0] }
    }

    static func read(_ url: URL, isRecording: Bool = false) throws -> Self? {
        let file = try AVAudioFile(forReading: url, commonFormat: .pcmFormatFloat32, interleaved: false)
        let format = file.processingFormat
        let sampleRate = format.sampleRate
        let fileLength = file.length
        guard sampleRate >= 8_000, fileLength >= 0 else { return nil }
        let captureDuration = Double(fileLength) / sampleRate
        if isRecording && captureDuration < minimumCaptureDuration { throw StudyRecordingIssue.tooShort }
        guard captureDuration > 0, captureDuration <= 60,
              let buffer = AVAudioPCMBuffer(pcmFormat: format,
                                            frameCapacity: AVAudioFrameCount((sampleRate * windowDuration).rounded())) else {
            return nil
        }
        let frequencies: [[Double]] = [
            [250, 350, 450], [550, 680, 810], [950, 1_120, 1_300],
            [1_500, 1_720, 1_940], [2_200, 2_450, 2_700], [3_000, 3_300, 3_650]
        ]
        let coefficients = frequencies.map { band in
            band.map { Float(2 * cos(2 * Double.pi * $0 / sampleRate)) }
        }
        let windowLength = Int(buffer.frameCapacity)
        let taper = (0..<windowLength).map { index in
            Float(0.5 - 0.5 * cos(2 * Double.pi * Double(index) / Double(windowLength - 1)))
        }
        var tapered = Array(repeating: Float.zero, count: windowLength)
        var levels: [Float] = []
        var spectra: [[Float]] = []
        var clippedSamples = 0
        var speechSamples = 0
        while file.framePosition < fileLength {
            try Task.checkCancellation()
            try file.read(into: buffer)
            let frames = Int(buffer.frameLength)
            let channels = Int(format.channelCount)
            guard frames > 0, channels > 0, let samples = buffer.floatChannelData else { break }
            var energy: Float = 0
            var clippedFrames = 0
            for frame in 0..<frames {
                var mono: Float = 0
                for channel in 0..<channels { mono += samples[channel][frame] }
                mono /= Float(channels)
                energy += mono * mono
                if abs(mono) >= 0.995 { clippedFrames += 1 }
                tapered[frame] = mono * taper[frame]
            }
            let rms = sqrt(energy / Float(frames))
            levels.append(rms)
            if rms >= 0.004 {
                clippedSamples += clippedFrames
                speechSamples += frames
            }
            spectra.append(rms >= 0.002 ? bandProfile(tapered.prefix(frames), coefficients: coefficients) : [])
        }
        return Self(levels: levels, spectra: spectra,
                    clippingRatio: Double(clippedSamples) / Double(max(1, speechSamples)),
                    isRecording: isRecording)
    }

    private static func bandProfile(_ samples: ArraySlice<Float>, coefficients: [[Float]]) -> [Float] {
        // Goertzel estimates energy at representative frequencies in each broad speech band.
        let bands = coefficients.map { band in
            band.reduce(Float.zero) { energy, coefficient in
                var previous: Float = 0
                var older: Float = 0
                for sample in samples {
                    let next = sample + coefficient * previous - older
                    older = previous
                    previous = next
                }
                return energy + max(0, previous * previous + older * older - coefficient * previous * older)
            }
        }
        let total = bands.reduce(0, +)
        guard total > 0, total.isFinite else { return [] }
        return bands.map { sqrt($0 / total) }
    }

    func qualityIssue(comparedTo reference: Self) -> StudyRecordingIssue? {
        if clippingRatio >= 0.015 { return .clipped }
        if sourceFrameCount >= 490 && sourceFrameCount - lastSpeechFrame <= 4 { return .possiblyCutOff }
        if duration >= 0.8 && noiseRatio >= 0.55 && noiseRatio > reference.noiseRatio + 0.30 {
            return .noisy
        }
        if speechDuration < reference.speechDuration * 0.55 && reference.speechDuration - speechDuration >= 0.22 {
            return .possiblyCutOff
        }
        let pauseMinimum = max(0.35, reference.duration * 0.3)
        let hasTwoAttempts = Self.runs(in: windows, matching: false).contains { pause in
            guard Double(pause.count) * Self.windowDuration >= pauseMinimum else { return false }
            let before = Double(windows[..<pause.lowerBound].filter { $0 }.count) * Self.windowDuration
            let after = Double(windows[pause.upperBound...].filter { $0 }.count) * Self.windowDuration
            let expected = reference.speechDuration
            return (0.75...1.35).contains(before / expected) && (0.75...1.35).contains(after / expected)
        }
        if hasTwoAttempts { return .possibleRepeat }
        return nil
    }

    func compare(to reference: Self) -> StudyRhythmComparison {
        let timingRatio = speechDuration / reference.speechDuration
        // Learners articulating clearly often read up to ~15% slower than studio native audio.
        let effectiveRatio = timingRatio > 1 ? max(1.0, timingRatio / 1.15) : timingRatio
        let durationMatch = min(1.0, effectiveRatio) / max(1.0, effectiveRatio)
        let sampleCount = 100
        var mismatchedPauses = 0
        var longestExtraPause = 0
        var extraPause = 0
        for sample in 0..<sampleCount {
            let spoken = windows[sample * windows.count / sampleCount]
            let expected = reference.windows[sample * reference.windows.count / sampleCount]
            if spoken != expected { mismatchedPauses += 1 }
            extraPause = !spoken && expected ? extraPause + 1 : 0
            longestExtraPause = max(longestExtraPause, extraPause)
        }
        let pauseMatch = 1 - Double(mismatchedPauses) / Double(sampleCount)
        let score = Int((100 * (0.65 * durationMatch + 0.35 * pauseMatch)).rounded())
        let feedback: String
        if pauseCount != reference.pauseCount && pauseMatch < 0.95 {
            feedback = pauseCount > reference.pauseCount
                ? studyL10n("你的录音停顿更多，可以跟着原音连读。")
                : studyL10n("原音停顿更多，可以跟着它的断句。")
        } else if timingRatio < 0.8 {
            feedback = studyL10n("整体偏快，试着放慢一点。")
        } else if timingRatio > 1.35 {
            feedback = studyL10n("整体偏慢，试着跟紧原音。")
        } else if Double(longestExtraPause) / Double(sampleCount) * duration >= 0.18 {
            feedback = studyL10n("录音中有一段停顿比原音长，再听一次停顿的位置。")
        } else if pauseMatch < 0.90 {
            feedback = studyL10n("停顿位置有差异，试着跟着原音的断句。")
        } else {
            feedback = studyL10n("时长和停顿与原音接近。")
        }
        return StudyRhythmComparison(
            score: score, paceScore: Int((durationMatch * 100).rounded()),
            pauseScore: Int((pauseMatch * 100).rounded()),
            referenceDuration: reference.duration, recordingDuration: duration,
            referencePauseCount: reference.pauseCount, recordingPauseCount: pauseCount,
            feedback: feedback, acoustic: compareSound(to: reference)
        )
    }

    private func compareSound(to reference: Self) -> StudySoundComparison? {
        guard spectra.count >= 6, reference.spectra.count >= 6 else { return nil }
        let count = min(96, max(spectra.count, reference.spectra.count))
        let radius = max(2, count / 8)
        let columns = count + 1
        var alignment = Array(repeating: Double.infinity, count: columns * columns)
        var direction = Array(repeating: UInt8(0), count: alignment.count)
        alignment[0] = 0
        for row in 1...count {
            for column in max(1, row - radius)...min(count, row + radius) {
                let cell = row * columns + column
                let diagonal = alignment[cell - columns - 1]
                let up = alignment[cell - columns] + 0.08
                let left = alignment[cell - 1] + 0.08
                let predecessor = min(diagonal, min(up, left))
                direction[cell] = predecessor == diagonal ? 0 : (predecessor == up ? 1 : 2)
                alignment[cell] = predecessor + soundDistance(row - 1, column - 1, count: count, reference: reference)
            }
        }
        var row = count
        var column = count
        var segmentTotals = Array(repeating: 0.0, count: 3)
        var segmentCounts = Array(repeating: 0, count: 3)
        var attemptBounds = Array(repeating: (start: count, end: 0), count: 3)
        var referenceBounds = attemptBounds
        var pathSteps = 0
        while row > 0 && column > 0 {
            let segment = (column - 1) * 3 / count
            segmentTotals[segment] += soundDistance(row - 1, column - 1, count: count, reference: reference)
            segmentCounts[segment] += 1
            attemptBounds[segment].start = min(attemptBounds[segment].start, row - 1)
            attemptBounds[segment].end = max(attemptBounds[segment].end, row)
            referenceBounds[segment].start = min(referenceBounds[segment].start, column - 1)
            referenceBounds[segment].end = max(referenceBounds[segment].end, column)
            pathSteps += 1
            switch direction[row * columns + column] {
            case 1: row -= 1
            case 2: column -= 1
            default:
                row -= 1
                column -= 1
            }
        }
        let segments = segmentCounts.indices.map { index in
            StudySoundSegment(
                score: Self.similarity(for: segmentTotals[index] / Double(segmentCounts[index])),
                referenceRange: reference.clipRange(for: referenceBounds[index], count: count),
                recordingRange: clipRange(for: attemptBounds[index], count: count)
            )
        }
        let score = Self.similarity(for: alignment[alignment.count - 1] / Double(pathSteps))
        return StudySoundComparison(score: score, segments: segments)
    }

    private func clipRange(for bounds: (start: Int, end: Int), count: Int) -> Range<Double> {
        let first = spectrumFrames[bounds.start * spectra.count / count]
        let last = spectrumFrames[min(spectra.count - 1, (bounds.end * spectra.count - 1) / count)]
        return (Double(first) * Self.windowDuration)..<(Double(last + 1) * Self.windowDuration)
    }

    private func soundDistance(_ row: Int, _ column: Int, count: Int, reference: Self) -> Double {
        let mine = spectra[row * spectra.count / count]
        let other = reference.spectra[column * reference.spectra.count / count]
        let overlap = zip(mine, other).reduce(Float.zero) { $0 + $1.0 * $1.1 }
        return max(0, 1 - Double(overlap))
    }

    private static func similarity(for distance: Double) -> Int {
        Int((100 * max(0, 1 - distance)).rounded())
    }

    private static func runs(in windows: [Bool], matching value: Bool) -> [Range<Int>] {
        var ranges: [Range<Int>] = []
        var start: Int?
        for (index, active) in windows.enumerated() {
            if active == value {
                if start == nil { start = index }
            } else if let lowerBound = start {
                ranges.append(lowerBound..<index)
                start = nil
            }
        }
        if let start { ranges.append(start..<windows.count) }
        return ranges
    }
}

struct StudySoundSegment: Sendable {
    let score: Int
    let referenceRange: Range<Double>
    let recordingRange: Range<Double>
}

struct StudySoundComparison: Sendable {
    let score: Int
    let segments: [StudySoundSegment]
}

enum StudyRecordingIssue: Error, Equatable, Sendable {
    case noReference, unreadable, tooShort, tooQuiet, clipped, noisy, possiblyCutOff, possibleRepeat

    var message: String {
        switch self {
        case .noReference: studyL10n("此内容缺少可用的内置原音，仍可回放录音。")
        case .unreadable: studyL10n("无法读取这次录音，请重录后再试。")
        case .tooShort: studyL10n("录音太短，未评分。请读完后再停止录音。")
        case .tooQuiet: studyL10n("未检测到足够的发声，未评分。请靠近麦克风重录。")
        case .clipped: studyL10n("声音过响，录音可能失真。请离麦克风远一点再录。")
        case .noisy: studyL10n("这段录音可能有持续背景声。请换到安静一点的地方再试。")
        case .possiblyCutOff: studyL10n("这次跟读可能没有录完整。请完整读一遍，读完再停止录音。")
        case .possibleRepeat: studyL10n("录音里可能有两遍跟读。重录时请只读一遍。")
        }
    }
}

struct StudyRhythmComparison: Sendable {
    let score: Int
    let paceScore: Int
    let pauseScore: Int
    let referenceDuration: Double
    let recordingDuration: Double
    let referencePauseCount: Int
    let recordingPauseCount: Int
    let feedback: String
    let acoustic: StudySoundComparison?

    static func analyze(recording: URL, reference: URL?) async -> Result<Self, StudyRecordingIssue> {
        let worker = Task.detached(priority: .userInitiated) { () -> Result<StudyRhythmComparison, StudyRecordingIssue> in
            do {
                guard let attempt = try StudySpeechRhythm.read(recording, isRecording: true) else { return .failure(.tooQuiet) }
                guard let reference, let original = try? StudySpeechRhythm.read(reference) else {
                    return .failure(.noReference)
                }
                if let issue = attempt.qualityIssue(comparedTo: original) { return .failure(issue) }
                return .success(attempt.compare(to: original))
            } catch let issue as StudyRecordingIssue {
                return .failure(issue)
            } catch {
                return .failure(.unreadable)
            }
        }
        return await withTaskCancellationHandler {
            await worker.value
        } onCancel: {
            worker.cancel()
        }
    }
}

private struct ShadowingRTLFlowLayout: Layout {
    var horizontalSpacing: CGFloat = 6
    var verticalSpacing: CGFloat = 7

    private struct RowItem {
        let index: Int
        let size: CGSize
    }

    private struct Row {
        var items: [RowItem] = []
        var width: CGFloat = 0
        var height: CGFloat = 0
    }

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let maxWidth = proposal.width ?? .greatestFiniteMagnitude
        let rows = computeRows(maxWidth: maxWidth, subviews: subviews)
        let totalHeight = rows.reduce(CGFloat.zero) { $0 + $1.height }
            + CGFloat(max(0, rows.count - 1)) * verticalSpacing
        let resolvedWidth = proposal.width ?? (rows.map(\.width).max() ?? 0)
        return CGSize(width: resolvedWidth, height: totalHeight)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let rows = computeRows(maxWidth: bounds.width, subviews: subviews)
        var y = bounds.minY
        for row in rows {
            var rightEdge = bounds.maxX
            for item in row.items {
                let x = rightEdge - item.size.width
                let itemY = y + (row.height - item.size.height) / 2
                subviews[item.index].place(
                    at: CGPoint(x: x, y: itemY),
                    anchor: .topLeading,
                    proposal: ProposedViewSize(item.size)
                )
                rightEdge = x - horizontalSpacing
            }
            y += row.height + verticalSpacing
        }
    }

    private func computeRows(maxWidth: CGFloat, subviews: Subviews) -> [Row] {
        var rows: [Row] = []
        var current = Row()
        for (index, subview) in subviews.enumerated() {
            let measured = subview.sizeThatFits(ProposedViewSize(width: maxWidth, height: nil))
            let width = min(measured.width, maxWidth)
            let size = CGSize(width: width, height: measured.height)
            let candidateWidth = current.items.isEmpty ? size.width : current.width + horizontalSpacing + size.width
            if !current.items.isEmpty && candidateWidth > maxWidth {
                rows.append(current)
                current = Row(items: [RowItem(index: index, size: size)], width: size.width, height: size.height)
            } else {
                current.items.append(RowItem(index: index, size: size))
                current.width = candidateWidth
                current.height = max(current.height, size.height)
            }
        }
        if !current.items.isEmpty { rows.append(current) }
        return rows
    }
}

struct ShadowingPracticeCard: View {
    private enum RecognitionEngine: String, CaseIterable, Identifiable {
        case local, cloud
        var id: Self { self }
    }

    private struct SelectedToken: Equatable {
        let isExpected: Bool
        let id: Int
        let text: String
        let status: StudyAITranscriptToken.Status
    }

    private struct AIRequest: Equatable {
        let id = UUID()
        let recording: URL
        let expected: String
        let acceptedSpellings: [String]
        let provider: StudyAIProvider
        let openRouterModel: StudyOpenRouterModel
        let gateway: String
    }

    private struct LocalASRRequest: Equatable {
        let id = UUID()
        let recording: URL
        let expected: String
        let acceptedSpellings: [String]
    }

    @AppStorage(StudyLocalASRSettings.enabledKey) private var localASREnabled = false
    @AppStorage(StudyAIKeychain.enabledKey) private var aiEnabled = false
    @AppStorage(StudyOpenRouterModel.preferenceKey) private var openRouterModel = StudyOpenRouterModel.whisper
    @AppStorage(StudyAIKeychain.gatewayKey) private var aiGateway = ""
    @AppStorage(StudyAIKeychain.revisionKey) private var aiSettingsRevision = 0
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyLocalASRManager.self) private var localASR
    @Environment(StudyAudio.self) private var audio
    @Environment(\.dynamicTypeSize) private var typeSize
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Environment(\.openURL) private var openURL
    @Environment(\.scenePhase) private var scenePhase
    @ScaledMetric(relativeTo: .title3) private var hebrewTokenSize: CGFloat = 21
    @ScaledMetric(relativeTo: .body) private var heardTokenSize: CGFloat = 18

    let hebrew: String
    var acceptedSpellings: [String] = []
    var title = "跟读对比"
    var recordingState: Binding<Bool>? = nil
    var referenceTitle: String? = nil

    @State private var recorder = StudyVoiceRecorder()
    @State private var audioScope = UUID()
    @State private var comparison: (recording: URL, result: Result<StudyRhythmComparison, StudyRecordingIssue>)?
    @State private var showsComparisonDetails = false

    @State private var preferredEngine: RecognitionEngine = .local
    @State private var selectedToken: SelectedToken?
    @State private var localRequest: LocalASRRequest?
    @State private var localResult: Result<StudyAITranscript, Error>?
    @State private var showsAIProviders = false
    @State private var aiRequest: AIRequest?
    @State private var aiResults: [StudyAIProvider: Result<StudyAITranscript, StudyAIError>] = [:]
    @State private var lastCloudProvider: StudyAIProvider?
    @State private var configuredProviders: [StudyAIProvider] = []

    private var referenceURL: URL? { audio.referenceRecordingURL(for: hebrew, includeDownloaded: true) }

    private var cloudEnabled: Bool { !StudyDistribution.isAppStore && aiEnabled }

    private var activeEngine: RecognitionEngine {
        if localASREnabled && cloudEnabled { return preferredEngine }
        return localASREnabled ? .local : .cloud
    }

    private var isPlayingReference: Bool {
        audio.playbackScope == audioScope && audio.playingPronunciation == hebrew
    }

    private var currentComparison: Result<StudyRhythmComparison, StudyRecordingIssue>? {
        guard let recording = recorder.completedRecordingURL, comparison?.recording == recording else { return nil }
        return comparison?.result
    }

    private var activeTranscript: StudyAITranscript? {
        let localTranscript: StudyAITranscript? = {
            if case .success(let value)? = localResult { return value }
            return nil
        }()
        let cloudTranscript: StudyAITranscript? = {
            if let provider = lastCloudProvider, case .success(let value)? = aiResults[provider] {
                return value
            }
            for provider in configuredProviders {
                if case .success(let value)? = aiResults[provider] { return value }
            }
            return nil
        }()
        return activeEngine == .local ? (localTranscript ?? cloudTranscript) : (cloudTranscript ?? localTranscript)
    }

    private var isAwaitingLocalAIForScore: Bool {
        guard let recording = recorder.completedRecordingURL,
              localASREnabled, localASR.isInstalled, canRecognize(recording) else { return false }
        return localRequest != nil || (localResult == nil && activeTranscript == nil)
    }

    private var shouldRetake: Bool {
        if case .failure(let issue)? = currentComparison { return issue != .noReference }
        return !recorder.hasRecording && recorder.errorMessage != nil
    }

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 18, style: .continuous)
        VStack(alignment: .leading, spacing: 0) {
            studioDockSection

            if recorder.permissionDenied {
                microphonePermissionBanner
                    .padding(.horizontal, 14)
                    .padding(.bottom, 12)
            } else if let error = recorder.errorMessage {
                issueBanner(title: "录音提示", message: error, isError: true)
                    .padding(.horizontal, 14)
                    .padding(.bottom, 12)
            } else if case .failure(let issue)? = currentComparison {
                issueBanner(
                    title: issue == .noReference ? "暂无节奏评分" : "这次暂不评分",
                    message: issue.message,
                    isError: issue != .noReference
                )
                .padding(.horizontal, 14)
                .padding(.bottom, 12)
            }

            if let recording = recorder.completedRecordingURL,
               canRecognize(recording),
               localASREnabled || cloudEnabled {
                sectionDivider
                unifiedAISection(recording: recording)
            }

            if recorder.completedRecordingURL != nil {
                switch currentComparison {
                case .success(let result)?:
                    if !isAwaitingLocalAIForScore {
                        sectionDivider
                        rhythmDashboardSection(result)
                    } else if activeEngine != .local {
                        sectionDivider
                        HStack(spacing: 10) {
                            ProgressView()
                                .tint(progress.theme.accent)
                            Text("正在用 Ivrit 离线分析并计算综合评分…")
                                .font(.footnote)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        .padding(14)
                    }
                case nil:
                    sectionDivider
                    HStack(spacing: 10) {
                        ProgressView()
                            .tint(progress.theme.accent)
                        Text(LocalizedStringKey(localASREnabled && localASR.isInstalled ? "正在准备离线语音分析…" : "正在分析节奏与声学特征…"))
                            .font(.footnote)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    .padding(14)
                case .failure?:
                    EmptyView()
                }
            }
        }
        .background(progress.theme.cardSurface, in: shape)
        .overlay(shape.strokeBorder(progress.theme.outline.opacity(0.9), lineWidth: 1))
        .shadow(color: Color.black.opacity(0.05), radius: 8, y: 3)
        .task(id: recorder.completedRecordingURL) {
            guard let recording = recorder.completedRecordingURL else { return }
            let result = await StudyRhythmComparison.analyze(recording: recording, reference: referenceURL)
            guard !Task.isCancelled, recorder.completedRecordingURL == recording else { return }
            comparison = (recording, result)
            if localASREnabled && localASR.isInstalled && canRecognize(recording) && localResult == nil && localRequest == nil {
                startLocalASRComparison(recording: recording)
            }
        }
        .task(id: localRequest) {
            guard localASREnabled, let request = localRequest, recorder.completedRecordingURL == request.recording else { return }
            do {
                let result = try await localASR.transcribe(recording: request.recording, expected: request.expected,
                                                           acceptedSpellings: request.acceptedSpellings)
                guard !Task.isCancelled, localRequest == request else { return }
                localResult = .success(result)
                localRequest = nil
            } catch {
                guard !Task.isCancelled, localRequest == request else { return }
                localResult = .failure(error)
                localRequest = nil
            }
        }
        .task(id: aiRequest) {
            guard aiEnabled, let request = aiRequest, recorder.completedRecordingURL == request.recording else { return }
            do {
                let result = try await StudyAITranscription.analyze(
                    recording: request.recording, expected: request.expected, acceptedSpellings: request.acceptedSpellings,
                    provider: request.provider, openRouterModel: request.openRouterModel, gateway: request.gateway
                )
                guard !Task.isCancelled, aiRequest == request else { return }
                aiResults[request.provider] = .success(result)
                lastCloudProvider = request.provider
                aiRequest = nil
            } catch {
                guard !Task.isCancelled, aiRequest == request else { return }
                aiResults[request.provider] = .failure(error as? StudyAIError ?? .requestFailed)
                lastCloudProvider = request.provider
                aiRequest = nil
            }
        }
        .onChange(of: recorder.state, initial: true) { _, state in
            recordingState?.wrappedValue = state == .recording
        }
        .onChange(of: scenePhase) { _, phase in
            if phase == .background { recorder.interrupt() }
        }
        .onReceive(NotificationCenter.default.publisher(for: AVAudioSession.interruptionNotification)
            .receive(on: DispatchQueue.main)) { notice in
            if notice.userInfo?[AVAudioSessionInterruptionTypeKey] as? UInt == AVAudioSession.InterruptionType.began.rawValue {
                recorder.interrupt()
            }
        }
        .onChange(of: recorder.completedRecordingURL) { _, _ in
            showsComparisonDetails = false
            resetAIComparison()
        }
        .onChange(of: localASREnabled) { _, enabled in
            if !enabled {
                localRequest = nil
                localResult = nil
            }
        }
        .onChange(of: aiEnabled, initial: true) { _, _ in reloadAIConfiguration() }
        .onChange(of: aiSettingsRevision) { _, _ in reloadAIConfiguration() }
        .onChange(of: openRouterModel) { _, _ in
            if aiRequest?.provider == .openRouter { aiRequest = nil }
            aiResults.removeValue(forKey: .openRouter)
        }
        .onChange(of: hebrew) { _, _ in
            audio.stop(scope: audioScope)
            resetAIComparison()
            recorder.cleanup()
        }
        .onDisappear {
            audio.stop(scope: audioScope)
            recordingState?.wrappedValue = false
            resetAIComparison()
            recorder.cleanup()
        }
    }

    // MARK: - Zone A: Studio Dock

    private var sectionDivider: some View {
        Divider()
            .overlay(progress.theme.outline.opacity(0.7))
            .padding(.horizontal, 14)
    }

    private var studioDockSection: some View {
        VStack(alignment: .leading, spacing: 11) {
            HStack(spacing: 8) {
                HStack(spacing: 7) {
                    Image(systemName: "mic.fill")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(.white)
                        .frame(width: 24, height: 24)
                        .background(
                            LinearGradient(
                                colors: progress.theme.heroGradient,
                                startPoint: .topLeading,
                                endPoint: .bottomTrailing
                            ),
                            in: RoundedRectangle(cornerRadius: 8, style: .continuous)
                        )
                    Text(title)
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                        .lineLimit(1)
                }
                Spacer(minLength: 4)
                statusBadge
            }

            if recorder.state == .recording {
                liveWaveformStrip
            }

            studioControls
        }
        .padding(14)
    }

    private var statusBadge: some View {
        let isRecording = recorder.state == .recording
        let isPlaying = recorder.state == .playing || isPlayingReference
        let foreground: Color = isRecording
            ? progress.theme.error
            : (isPlaying ? progress.theme.success : progress.theme.mutedInk)
        let background: Color = isRecording
            ? progress.theme.errorSurface
            : (isPlaying ? progress.theme.successSurface : progress.theme.insetSurface)

        return HStack(spacing: 5) {
            if isRecording {
                Circle()
                    .fill(progress.theme.error)
                    .frame(width: 7, height: 7)
            }
            Text(statusBadgeText)
                .font(.caption2.weight(.semibold))
                .monospacedDigit()
                .lineLimit(1)
        }
        .foregroundStyle(foreground)
        .padding(.horizontal, 9)
        .padding(.vertical, 4)
        .background(background, in: Capsule())
    }

    private var statusBadgeText: String {
        switch recorder.state {
        case .recording:
            let elapsed = recorder.recordingElapsed
            let secs = Int(elapsed)
            let tenths = Int((elapsed * 10).truncatingRemainder(dividingBy: 10))
            return String(format: "00:%02d.%d / 00:10", secs, tenths)
        case .playing:
            if let segment = recorder.playingSegment {
                let names = ["开头", "中段", "结尾"]
                let label = names.indices.contains(segment) ? studyL10n(names[segment]) : studyL10n("分段")
                return studyL10n("分段对比 · %@", label)
            }
            return studyL10n("正在回放")
        case .recorded:
            if isPlayingReference { return studyL10n("正在播放原音") }
            if let dur = recorder.lastRecordingDuration {
                return studyL10n("已录 %@s", dur.formatted(.number.precision(.fractionLength(1))))
            }
            return studyL10n("已完成录音")
        case .idle:
            return isPlayingReference ? studyL10n("正在播放原音") : studyL10n("仅本机暂存 · 10s")
        }
    }

    private var liveWaveformStrip: some View {
        let progressRatio = min(1, max(0, recorder.recordingElapsed / StudyVoiceRecorder.maxRecordingDuration))
        return VStack(spacing: 7) {
            HStack(alignment: .center, spacing: 3) {
                ForEach(Array(recorder.waveformSamples.enumerated()), id: \.offset) { _, sample in
                    Capsule()
                        .fill(
                            LinearGradient(
                                colors: [progress.theme.error.opacity(0.75), progress.theme.error],
                                startPoint: .top,
                                endPoint: .bottom
                            )
                        )
                        .frame(maxWidth: .infinity)
                        .frame(height: max(5, sample * 30))
                        .animation(reduceMotion ? nil : .easeOut(duration: 0.08), value: sample)
                }
            }
            .frame(height: 32)

            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Capsule().fill(progress.theme.outline.opacity(0.6))
                    Capsule()
                        .fill(progress.theme.error)
                        .frame(width: geo.size.width * progressRatio)
                }
            }
            .frame(height: 3)

            HStack {
                Text("自然完整读一遍即可")
                Spacer()
                Text("\(recorder.recordingElapsed.formatted(.number.precision(.fractionLength(1))))s / 10.0s")
                    .monospacedDigit()
            }
            .font(.caption2)
            .foregroundStyle(progress.theme.mutedInk)
        }
        .padding(.horizontal, 12)
        .padding(.vertical, 10)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
    }

    private var studioControls: some View {
        let layout = typeSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(spacing: 8))
            : AnyLayout(HStackLayout(spacing: 8))
        let recording = recorder.state == .recording
        let hasRec = recorder.completedRecordingURL != nil
        let playingRecording = recorder.state == .playing && recorder.playingSegment == nil
        let retrying = recorder.hasRecording || shouldRetake
        let isPrimaryMic = !recorder.permissionDenied && (!recorder.hasRecording || shouldRetake)

        return layout {
            Button {
                playReferenceAudio()
            } label: {
                Label(LocalizedStringKey(referenceTitle ?? "原音"), systemImage: "speaker.wave.2")
                    .font(.footnote.weight(.semibold))
                    .lineLimit(1)
                    .minimumScaleFactor(0.85)
                    .frame(maxWidth: .infinity, minHeight: 44)
                    .foregroundStyle(isPlayingReference ? progress.theme.success : progress.theme.ink)
                    .background(
                        isPlayingReference ? progress.theme.successSurface : progress.theme.insetSurface,
                        in: RoundedRectangle(cornerRadius: 13, style: .continuous)
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .strokeBorder(
                                isPlayingReference ? progress.theme.success.opacity(0.35) : progress.theme.outline.opacity(0.75),
                                lineWidth: 1
                            )
                    )
            }
            .buttonStyle(.plain)
            .disabled(recording)
            .opacity(recording ? 0.45 : 1)

            Button {
                audio.stop()
                Task { await recorder.toggleRecording() }
            } label: {
                Label(
                    recording ? "停止" : (shouldRetake ? "重新录音" : (retrying ? "重录" : "开始录音")),
                    systemImage: recording ? "stop.fill" : (retrying && !shouldRetake ? "arrow.counterclockwise" : "mic.fill")
                )
                .font(.footnote.weight(.bold))
                .lineLimit(1)
                .minimumScaleFactor(0.85)
                .frame(maxWidth: .infinity, minHeight: 44)
                .foregroundStyle((recording || isPrimaryMic) ? Color.white : progress.theme.accent)
                .background {
                    if recording {
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .fill(progress.theme.error)
                    } else if isPrimaryMic {
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .fill(
                                LinearGradient(
                                    colors: progress.theme.heroGradient,
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing
                                )
                            )
                    } else {
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .fill(progress.theme.cardSurface)
                    }
                }
                .overlay(
                    RoundedRectangle(cornerRadius: 13, style: .continuous)
                        .strokeBorder(
                            (recording || isPrimaryMic) ? Color.clear : progress.theme.accent.opacity(0.35),
                            lineWidth: 1.25
                        )
                )
            }
            .buttonStyle(.plain)

            Button {
                audio.stop()
                if recorder.playingSegment != nil { recorder.stopPlayback() }
                recorder.togglePlayback()
            } label: {
                Label(LocalizedStringKey(playingRecording ? "停止" : "回放"),
                      systemImage: playingRecording ? "stop.fill" : "play.fill")
                    .font(.footnote.weight(.semibold))
                    .lineLimit(1)
                    .minimumScaleFactor(0.85)
                    .frame(maxWidth: .infinity, minHeight: 44)
                    .foregroundStyle(playingRecording ? progress.theme.success : progress.theme.ink)
                    .background(
                        playingRecording ? progress.theme.successSurface : progress.theme.insetSurface,
                        in: RoundedRectangle(cornerRadius: 13, style: .continuous)
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .strokeBorder(
                                playingRecording ? progress.theme.success.opacity(0.35) : progress.theme.outline.opacity(0.75),
                                lineWidth: 1
                            )
                    )
            }
            .buttonStyle(.plain)
            .disabled(!hasRec)
            .opacity(hasRec ? 1 : 0.42)
        }
    }

    private func playReferenceAudio() {
        recorder.pauseForReferencePlayback()
        audio.speak(
            hebrew,
            rate: referenceURL == nil ? progress.speechRate : 1,
            bundledOnly: referenceURL != nil || referenceTitle != nil,
            allowDownloadedRecording: true,
            scope: audioScope
        )
    }

    private var microphonePermissionBanner: some View {
        VStack(alignment: .leading, spacing: 8) {
            issueBanner(title: "需要麦克风权限", message: "请在系统设置中允许 Alef 使用麦克风，以便进行跟读对比。", isError: true)
            Button("打开系统设置", systemImage: "gear") {
                if let url = URL(string: UIApplication.openSettingsURLString) { openURL(url) }
            }
            .buttonStyle(StudyButtonStyle(learningAction: true))
        }
    }

    private func issueBanner(title: String, message: String, isError: Bool) -> some View {
        HStack(alignment: .top, spacing: 10) {
            Image(systemName: isError ? "exclamationmark.circle.fill" : "info.circle.fill")
                .font(.subheadline)
                .foregroundStyle(isError ? progress.theme.error : progress.theme.mutedInk)
                .frame(width: 26, height: 26)
                .background(
                    (isError ? progress.theme.error.opacity(0.14) : progress.theme.cardSurface),
                    in: RoundedRectangle(cornerRadius: 8, style: .continuous)
                )
            VStack(alignment: .leading, spacing: 2) {
                Text(LocalizedStringKey(title))
                    .font(.footnote.weight(.bold))
                    .foregroundStyle(isError ? progress.theme.error : progress.theme.ink)
                Text(LocalizedStringKey(message))
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
            }
            Spacer(minLength: 0)
        }
        .padding(11)
        .background(
            isError ? progress.theme.errorSurface : progress.theme.insetSurface,
            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(isError ? progress.theme.error.opacity(0.25) : progress.theme.outline, lineWidth: 1)
        )
    }

    // MARK: - Zone B: Unified AI Word-by-Word Comparison

    private func unifiedAISection(recording: URL) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                Label("AI 逐词转写对比", systemImage: "sparkles")
                    .font(.footnote.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                Spacer(minLength: 4)
                engineHeaderControl
            }

            if activeEngine == .local {
                localEngineBody(recording: recording)
            } else {
                cloudEngineBody(recording: recording)
            }
        }
        .padding(14)
    }

    @ViewBuilder
    private var engineHeaderControl: some View {
        if localASREnabled && cloudEnabled {
            HStack(spacing: 2) {
                engineSegmentButton(.local, title: "本地离线", symbol: "lock.shield")
                engineSegmentButton(.cloud, title: "云端 AI", symbol: "icloud")
            }
            .padding(3)
            .background(progress.theme.insetSurface, in: Capsule())
            .overlay(Capsule().strokeBorder(progress.theme.outline.opacity(0.75), lineWidth: 1))
        } else if localASREnabled {
            Label("Ivrit 本地 · 零上传", systemImage: "lock.shield")
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.accent)
                .padding(.horizontal, 9)
                .padding(.vertical, 4)
                .background(progress.theme.insetSurface, in: Capsule())
        } else {
            Label(activeCloudBadgeTitle, systemImage: "icloud")
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.accent)
                .padding(.horizontal, 9)
                .padding(.vertical, 4)
                .background(progress.theme.insetSurface, in: Capsule())
        }
    }

    private func engineSegmentButton(_ engine: RecognitionEngine, title: String, symbol: String) -> some View {
        let selected = activeEngine == engine
        return Button {
            selectedToken = nil
            if reduceMotion {
                preferredEngine = engine
            } else {
                withAnimation(.easeInOut(duration: 0.18)) { preferredEngine = engine }
            }
        } label: {
            Label(LocalizedStringKey(title), systemImage: symbol)
                .font(.caption2.weight(.semibold))
                .foregroundStyle(selected ? progress.theme.accent : progress.theme.mutedInk)
                .padding(.horizontal, 9)
                .padding(.vertical, 5)
                .background(selected ? progress.theme.cardSurface : Color.clear, in: Capsule())
                .shadow(color: selected ? Color.black.opacity(0.08) : .clear, radius: 3, y: 1)
        }
        .buttonStyle(.plain)
    }

    private var activeCloudBadgeTitle: String {
        if let lastCloudProvider { return lastCloudProvider.title }
        if configuredProviders.count == 1, let only = configuredProviders.first { return only.title }
        return studyL10n("云端 AI")
    }

    @ViewBuilder
    private func localEngineBody(recording: URL) -> some View {
        if !localASR.isInstalled {
            setupGuideCard(
                title: "尚未下载离线语音模型（Ivrit）",
                message: studyL10n("请先到「我的 → %@」下载离线模型，下载后即可全程设备端离线转写。", studyL10n(StudyDistribution.isAppStore ? "本地语音识别" : "AI 与语音识别"))
            )
        } else if localRequest != nil {
            aiLoadingCard(message: "正在设备端用 Ivrit 离线转写…")
        } else if let localResult {
            switch localResult {
            case .success(let transcript):
                transcriptDiffCanvas(
                    transcript: transcript,
                    engineLabel: "Ivrit 离线",
                    onRetest: { startLocalASRComparison(recording: recording) }
                )
            case .failure(let error):
                VStack(alignment: .leading, spacing: 8) {
                    issueBanner(title: "本地识别未完成", message: error.localizedDescription, isError: true)
                    aiTriggerButton(
                        title: "重新进行本地离线识别",
                        subtitle: "Ivrit · 零上传",
                        symbol: "waveform",
                        action: { startLocalASRComparison(recording: recording) }
                    )
                }
            }
        } else {
            aiTriggerButton(
                title: "本地离线逐词识别",
                subtitle: "Ivrit · 零上传",
                symbol: "waveform",
                action: { startLocalASRComparison(recording: recording) }
            )
        }
    }

    @ViewBuilder
    private func cloudEngineBody(recording: URL) -> some View {
        let displayProvider = lastCloudProvider ?? configuredProviders.first { aiResults[$0] != nil }

        VStack(alignment: .leading, spacing: 10) {
            if configuredProviders.isEmpty {
                setupGuideCard(
                    title: "尚未配置云端 AI 服务",
                    message: "请在「我的 → AI 与语音识别」中启用云端服务并保存密钥后再试。"
                )
            } else if let req = aiRequest {
                aiLoadingCard(message: studyL10n("正在通过 %@ 识别录音…", req.provider.title))
            } else if let provider = displayProvider, let result = aiResults[provider] {
                switch result {
                case .success(let transcript):
                    transcriptDiffCanvas(
                        transcript: transcript,
                        engineLabel: provider.title,
                        onRetest: { showsAIProviders = true }
                    )
                case .failure(let error):
                    VStack(alignment: .leading, spacing: 8) {
                        issueBanner(title: studyL10n("%@ 识别失败", provider.title), message: error.localizedDescription, isError: true)
                        aiTriggerButton(
                            title: "重新用云端 AI 识别",
                            subtitle: "发送前确认 ›",
                            symbol: "icloud",
                            action: { showsAIProviders = true }
                        )
                    }
                }
            } else {
                aiTriggerButton(
                    title: "用云端 AI 逐词识别",
                    subtitle: "发送前确认 ›",
                    symbol: "icloud",
                    action: { showsAIProviders = true }
                )
            }
        }
        .confirmationDialog("发送本次跟读录音？", isPresented: $showsAIProviders, titleVisibility: .visible) {
            ForEach(configuredProviders) { provider in
                Button(studyL10n("同意并发送至 %@", provider.title)) {
                    startAIComparison(recording: recording, provider: provider)
                }
            }
            Button("取消", role: .cancel) {}
        } message: {
            Text(aiUploadDisclosure)
        }
    }

    private func aiTriggerButton(title: String, subtitle: String, symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            HStack(spacing: 8) {
                Label(LocalizedStringKey(title), systemImage: symbol)
                    .font(.footnote.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                Spacer(minLength: 4)
                Text(LocalizedStringKey(subtitle))
                    .font(.caption2.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)
            }
            .padding(.horizontal, 13)
            .padding(.vertical, 12)
            .frame(maxWidth: .infinity, minHeight: 44)
            .background(progress.theme.highlightedSurface.opacity(0.85), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .strokeBorder(progress.theme.accent.opacity(0.24), lineWidth: 1)
            )
        }
        .buttonStyle(.plain)
    }

    private func aiLoadingCard(message: String) -> some View {
        VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                ProgressView()
                    .controlSize(.small)
                    .tint(progress.theme.accent)
                Text(LocalizedStringKey(message))
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
            }
            VStack(alignment: .trailing, spacing: 7) {
                Capsule().fill(progress.theme.outline.opacity(0.55)).frame(height: 12).frame(maxWidth: .infinity)
                Capsule().fill(progress.theme.outline.opacity(0.4)).frame(width: 170, height: 12)
            }
        }
        .padding(13)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 15, style: .continuous))
    }

    private func setupGuideCard(title: String, message: String) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(LocalizedStringKey(title))
                .font(.footnote.weight(.bold))
                .foregroundStyle(progress.theme.ink)
            Text(LocalizedStringKey(message))
                .font(.caption)
                .foregroundStyle(progress.theme.mutedInk)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(12)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
        .overlay(
            RoundedRectangle(cornerRadius: 14, style: .continuous)
                .strokeBorder(progress.theme.outline, style: StrokeStyle(lineWidth: 1, dash: [5, 4]))
        )
    }

    private func transcriptDiffCanvas(
        transcript: StudyAITranscript,
        engineLabel: String,
        onRetest: @escaping () -> Void
    ) -> some View {
        let isPerfect = transcript.isExactMatch
        let diffCount = transcript.missingWords.count + transcript.extraWords.count

        return VStack(alignment: .leading, spacing: 10) {
            HStack(spacing: 8) {
                HStack(spacing: 5) {
                    Image(systemName: isPerfect ? "checkmark.circle.fill" : "exclamationmark.triangle.fill")
                        .font(.caption2.weight(.bold))
                    Text(
                        isPerfect
                            ? studyL10n("全句一致 · %lld/%lld 词", transcript.matchedWordCount, max(1, transcript.expectedWordCount))
                            : studyL10n("命中 %lld/%lld 词 · %lld 处差异", transcript.matchedWordCount, max(1, transcript.expectedWordCount), diffCount)
                    )
                    .font(.caption.weight(.bold))
                    .monospacedDigit()
                }
                .foregroundStyle(isPerfect ? progress.theme.success : progress.theme.reminder)
                .padding(.horizontal, 10)
                .padding(.vertical, 5)
                .background(
                    isPerfect ? progress.theme.successSurface : progress.theme.reminderSurface,
                    in: Capsule()
                )
                .overlay(
                    Capsule().strokeBorder(
                        (isPerfect ? progress.theme.success : progress.theme.reminder).opacity(0.28),
                        lineWidth: 1
                    )
                )

                Spacer(minLength: 4)

                Button(action: onRetest) {
                    Label("重测", systemImage: "arrow.counterclockwise")
                        .font(.caption2.weight(.semibold))
                        .foregroundStyle(progress.theme.mutedInk)
                        .padding(.horizontal, 9)
                        .padding(.vertical, 5)
                        .background(progress.theme.cardSurface, in: Capsule())
                        .overlay(Capsule().strokeBorder(progress.theme.outline, lineWidth: 1))
                }
                .buttonStyle(.plain)
            }

            // Expected sentence RTL word-by-word card
            VStack(alignment: .leading, spacing: 7) {
                HStack {
                    Text("原句逐词对照（点词查看说明）")
                    Spacer(minLength: 4)
                    Text(engineLabel)
                }
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.mutedInk)

                ShadowingRTLFlowLayout(horizontalSpacing: 6, verticalSpacing: 7) {
                    ForEach(transcript.expectedTokens) { token in
                        tokenChip(token: token, isExpected: true)
                    }
                }
                .frame(maxWidth: .infinity, alignment: .trailing)
                .environment(\.layoutDirection, .leftToRight)

                if let selected = selectedToken {
                    tokenInspectorStrip(selected)
                }
            }
            .padding(11)
            .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 13, style: .continuous))
            .overlay(
                RoundedRectangle(cornerRadius: 13, style: .continuous)
                    .strokeBorder(progress.theme.outline.opacity(0.85), lineWidth: 1)
            )

            // AI heard strip (shown when there are differences)
            if !isPerfect {
                VStack(alignment: .leading, spacing: 6) {
                    HStack {
                        Text("AI 听到的内容")
                        Spacer(minLength: 4)
                        Text("已标出多读 / 替换词")
                    }
                    .font(.caption2.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)

                    ShadowingRTLFlowLayout(horizontalSpacing: 6, verticalSpacing: 6) {
                        ForEach(transcript.recognizedTokens) { token in
                            tokenChip(token: token, isExpected: false)
                        }
                    }
                    .frame(maxWidth: .infinity, alignment: .trailing)
                    .environment(\.layoutDirection, .leftToRight)
                }
                .padding(10)
                .background(progress.theme.cardSurface.opacity(0.65), in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                .overlay(
                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                        .strokeBorder(progress.theme.outline.opacity(0.6), lineWidth: 1)
                )
            }

            // Legend + disclaimer
            HStack(spacing: 10) {
                legendDot(color: progress.theme.success, title: "命中")
                if !transcript.missingWords.isEmpty {
                    legendDot(color: progress.theme.error, title: "漏读/替换")
                }
                if !transcript.extraWords.isEmpty {
                    legendDot(color: progress.theme.reminder, title: "多读")
                }
                Spacer(minLength: 4)
                Text("识别仅供参考")
                    .font(.caption2)
                    .foregroundStyle(progress.theme.mutedInk)
            }
        }
        .padding(12)
        .background(
            isPerfect ? progress.theme.successSurface.opacity(0.55) : progress.theme.insetSurface,
            in: RoundedRectangle(cornerRadius: 16, style: .continuous)
        )
        .overlay(
            RoundedRectangle(cornerRadius: 16, style: .continuous)
                .strokeBorder(
                    isPerfect ? progress.theme.success.opacity(0.28) : progress.theme.outline.opacity(0.8),
                    lineWidth: 1
                )
        )
    }

    private func tokenChip(token: StudyAITranscriptToken, isExpected: Bool) -> some View {
        let isSelected = selectedToken?.isExpected == isExpected && selectedToken?.id == token.id
        let fontSize = isExpected ? hebrewTokenSize : heardTokenSize
        let foreground: Color = switch token.status {
        case .matched: progress.theme.ink
        case .missing: progress.theme.error
        case .extra: progress.theme.reminder
        }
        let background: Color = switch token.status {
        case .matched: Color.clear
        case .missing: progress.theme.errorSurface
        case .extra: progress.theme.reminderSurface
        }
        let border: Color = switch token.status {
        case .matched: Color.clear
        case .missing: progress.theme.error.opacity(0.32)
        case .extra: progress.theme.reminder.opacity(0.35)
        }

        return Button {
            let candidate = SelectedToken(isExpected: isExpected, id: token.id, text: token.text, status: token.status)
            if reduceMotion {
                selectedToken = selectedToken == candidate ? nil : candidate
            } else {
                withAnimation(.easeInOut(duration: 0.16)) {
                    selectedToken = selectedToken == candidate ? nil : candidate
                }
            }
        } label: {
            Text(token.text)
                .underline(token.status == .missing, pattern: .dot, color: progress.theme.error)
                .font(.system(size: fontSize, weight: isExpected ? .semibold : .medium, design: .serif))
                .foregroundStyle(foreground)
                .environment(\.layoutDirection, .rightToLeft)
                .padding(.horizontal, token.status == .matched ? 3 : 7)
                .padding(.vertical, 2)
                .background(background, in: RoundedRectangle(cornerRadius: 8, style: .continuous))
                .overlay(alignment: .bottom) {
                    if token.status == .matched && isExpected {
                        Capsule()
                            .fill(progress.theme.success.opacity(0.35))
                            .frame(height: 2)
                            .padding(.horizontal, 2)
                    }
                }
                .overlay(
                    RoundedRectangle(cornerRadius: 8, style: .continuous)
                        .strokeBorder(isSelected ? progress.theme.accent : border, lineWidth: isSelected ? 1.5 : 1)
                )
        }
        .buttonStyle(.plain)
        .accessibilityLabel("\(token.text)，\(tokenStatusLabel(token.status))")
    }

    private func tokenStatusLabel(_ status: StudyAITranscriptToken.Status) -> String {
        switch status {
        case .matched: studyL10n("已命中")
        case .missing: studyL10n("疑似漏读或替换")
        case .extra: studyL10n("疑似多读或替换")
        }
    }

    private func tokenInspectorStrip(_ token: SelectedToken) -> some View {
        let message: String = switch token.status {
        case .matched:
            studyL10n("「%@」发音清晰命中。", token.text)
        case .missing:
            studyL10n("「%@」疑似漏读或被替换，可点右侧原音重点对照。", token.text)
        case .extra:
            studyL10n("「%@」是识别到的多读或替换词，请结合原音核对。", token.text)
        }

        return HStack(spacing: 8) {
            Text(message)
                .font(.caption)
                .foregroundStyle(progress.theme.ink)
                .textSelection(.enabled)
                .fixedSize(horizontal: false, vertical: true)
            Spacer(minLength: 4)
            Button {
                playReferenceAudio()
            } label: {
                Label("原音", systemImage: "speaker.wave.2")
                    .font(.caption2.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                    .padding(.horizontal, 8)
                    .padding(.vertical, 5)
                    .background(progress.theme.cardSurface, in: Capsule())
                    .overlay(Capsule().strokeBorder(progress.theme.outline, lineWidth: 1))
            }
            .buttonStyle(.plain)
        }
        .padding(.horizontal, 10)
        .padding(.vertical, 8)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
    }

    private func legendDot(color: Color, title: String) -> some View {
        HStack(spacing: 4) {
            Circle().fill(color).frame(width: 7, height: 7)
            Text(LocalizedStringKey(title))
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.mutedInk)
        }
    }

    // MARK: - Zone C: Compact Rhythm Ring & 3-Tile Segment Equalizer

    private func scoreTint(for score: Int) -> Color {
        if score >= 85 { return progress.theme.success }
        if score >= 70 { return progress.theme.reminder }
        return progress.theme.error
    }

    private func rhythmDashboardSection(_ result: StudyRhythmComparison) -> some View {
        let transcript = activeTranscript
        let displayScore = transcript?.combinedScore(rhythmScore: result.score) ?? result.score
        let ringColor = scoreTint(for: displayScore)
        let titleText = transcript != nil ? studyL10n("综合跟读评分") : studyL10n("语速与节奏参考")
        let summaryText: String = {
            if let transcript {
                if transcript.isExactMatch {
                    return studyL10n("发音清晰命中 · %@", result.feedback)
                }
                let diffCount = transcript.missingWords.count + transcript.extraWords.count
                return studyL10n("有 %lld 处词音差异 · 可对照上方高亮词", diffCount)
            }
            if localRequest != nil {
                return studyL10n("正在用 Ivrit 离线识别，完成后更新综合分…")
            }
            return result.feedback
        }()

        return VStack(alignment: .leading, spacing: 11) {
            Button {
                if reduceMotion {
                    showsComparisonDetails.toggle()
                } else {
                    withAnimation(.easeInOut(duration: 0.2)) { showsComparisonDetails.toggle() }
                }
            } label: {
                HStack(spacing: 12) {
                    ZStack {
                        Circle()
                            .stroke(progress.theme.insetSurface, lineWidth: 4.5)
                        Circle()
                            .trim(from: 0, to: CGFloat(max(0, min(100, displayScore))) / 100)
                            .stroke(ringColor, style: StrokeStyle(lineWidth: 4.5, lineCap: .round))
                            .rotationEffect(.degrees(-90))
                        Text("\(displayScore)")
                            .font(.subheadline.weight(.heavy))
                            .monospacedDigit()
                            .foregroundStyle(progress.theme.ink)
                    }
                    .frame(width: 48, height: 48)
                    .animation(reduceMotion ? nil : .easeInOut(duration: 0.28), value: displayScore)
                    .accessibilityHidden(true)

                    VStack(alignment: .leading, spacing: 4) {
                        Text(titleText)
                            .font(.footnote.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                        Text(summaryText)
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                            .fixedSize(horizontal: false, vertical: true)
                        HStack(spacing: 5) {
                            if let transcript {
                                metricChip(label: "词准确", value: transcript.wordAccuracyScore)
                                metricChip(label: "节奏", value: result.score)
                                if let acoustic = result.acoustic {
                                    metricChip(label: "声音", value: acoustic.score)
                                }
                            } else {
                                metricChip(label: "语速", value: result.paceScore)
                                metricChip(label: "停顿", value: result.pauseScore)
                                if let acoustic = result.acoustic {
                                    metricChip(label: "声音", value: acoustic.score)
                                }
                            }
                        }
                    }

                    Spacer(minLength: 4)

                    HStack(spacing: 3) {
                        Text(LocalizedStringKey(showsComparisonDetails ? "收起" : "分段"))
                        Image(systemName: showsComparisonDetails ? "chevron.up" : "chevron.down")
                            .font(.caption2.weight(.bold))
                    }
                    .font(.caption2.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)
                    .padding(.horizontal, 9)
                    .padding(.vertical, 5)
                    .background(progress.theme.insetSurface, in: Capsule())
                }
                .frame(minHeight: 50)
                .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("\(titleText) \(displayScore) 分，\(summaryText)，\(showsComparisonDetails ? "收起" : "展开")分段详情")

            if showsComparisonDetails {
                rhythmDetailsPanel(result)
            }
        }
        .padding(14)
    }

    private func metricChip(label: String, value: Int) -> some View {
        HStack(spacing: 3) {
            Text(LocalizedStringKey(label))
                .foregroundStyle(progress.theme.mutedInk)
            Text("\(value)")
                .fontWeight(.bold)
                .foregroundStyle(progress.theme.ink)
                .monospacedDigit()
        }
        .font(.caption2)
        .padding(.horizontal, 7)
        .padding(.vertical, 2.5)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 7, style: .continuous))
    }

    private func rhythmDetailsPanel(_ result: StudyRhythmComparison) -> some View {
        let maxDuration = max(result.referenceDuration, result.recordingDuration, 0.1)
        return VStack(alignment: .leading, spacing: 10) {
            Divider()
                .overlay(progress.theme.outline.opacity(0.65))

            VStack(spacing: 6) {
                durationBarRow(
                    label: "原音",
                    duration: result.referenceDuration,
                    ratio: result.referenceDuration / maxDuration,
                    color: progress.theme.accent
                )
                durationBarRow(
                    label: "录音",
                    duration: result.recordingDuration,
                    ratio: result.recordingDuration / maxDuration,
                    color: progress.theme.learningAction
                )
                HStack {
                    Text("停顿对比：原音 \(result.referencePauseCount) 次 · 录音 \(result.recordingPauseCount) 次")
                    Spacer(minLength: 4)
                    if let acoustic = result.acoustic {
                        Text("声音 \(acoustic.score)/100")
                            .monospacedDigit()
                    }
                }
                .font(.caption2)
                .foregroundStyle(progress.theme.mutedInk)
                .padding(.top, 2)
            }
            .padding(10)
            .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 13, style: .continuous))

            if let acoustic = result.acoustic {
                soundComparisonTiles(acoustic)
            } else {
                Text("有效声音片段较短，本次仅展示节奏对比。")
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
            }
        }
    }

    private func durationBarRow(label: String, duration: Double, ratio: Double, color: Color) -> some View {
        HStack(spacing: 8) {
            Text(LocalizedStringKey(label))
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.mutedInk)
                .frame(width: 34, alignment: .leading)
            GeometryReader { geo in
                ZStack(alignment: .leading) {
                    Capsule().fill(progress.theme.outline.opacity(0.45))
                    Capsule()
                        .fill(color)
                        .frame(width: max(6, geo.size.width * CGFloat(min(1, max(0, ratio)))))
                }
            }
            .frame(height: 6)
            Text("\(duration.formatted(.number.precision(.fractionLength(2))))s")
                .font(.caption2.weight(.bold))
                .monospacedDigit()
                .foregroundStyle(progress.theme.ink)
                .frame(width: 42, alignment: .trailing)
        }
    }

    private func soundComparisonTiles(_ result: StudySoundComparison) -> some View {
        let names = ["开头", "中段", "结尾"]
        let weakestIndex: Int? = {
            guard let minIdx = result.segments.indices.min(by: { result.segments[$0].score < result.segments[$1].score }),
                  let maxScore = result.segments.map(\.score).max(),
                  maxScore - result.segments[minIdx].score >= 12 else { return nil }
            return minIdx
        }()
        let layout = typeSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(spacing: 8))
            : AnyLayout(HStackLayout(spacing: 8))

        return VStack(alignment: .leading, spacing: 8) {
            HStack {
                Text("分段听辨对比")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                Spacer(minLength: 4)
                Text("点按先听原音，再听录音")
                    .font(.caption2)
                    .foregroundStyle(progress.theme.mutedInk)
            }

            layout {
                ForEach(result.segments.indices, id: \.self) { index in
                    let segment = result.segments[index]
                    let name = names.indices.contains(index) ? studyL10n(names[index]) : studyL10n("第 %lld 段", index + 1)
                    let playing = recorder.playingSegment == index
                    let isWeak = weakestIndex == index
                    let tint = scoreTint(for: segment.score)

                    Button {
                        guard let referenceURL else { return }
                        audio.stop()
                        recorder.toggleSegment(index, segment: segment, referenceURL: referenceURL)
                    } label: {
                        VStack(spacing: 5) {
                            HStack {
                                Text(name)
                                    .font(.caption2.weight(.bold))
                                    .foregroundStyle(progress.theme.ink)
                                Spacer(minLength: 2)
                                Image(systemName: playing ? "stop.fill" : "play.fill")
                                    .font(.caption2)
                                    .foregroundStyle(playing ? progress.theme.success : progress.theme.accent)
                            }
                            Text("\(segment.score)")
                                .font(.title3.weight(.heavy))
                                .monospacedDigit()
                                .foregroundStyle(tint)
                            GeometryReader { geo in
                                ZStack(alignment: .leading) {
                                    Capsule().fill(progress.theme.outline.opacity(0.45))
                                    Capsule()
                                        .fill(tint)
                                        .frame(width: geo.size.width * CGFloat(max(0, min(100, segment.score))) / 100)
                                }
                            }
                            .frame(height: 4)
                            Text(LocalizedStringKey(playing ? "播放中…" : (isWeak ? "建议重听" : "点击对比")))
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(
                                    playing ? progress.theme.success : (isWeak ? progress.theme.reminder : progress.theme.mutedInk)
                                )
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(progress.theme.cardSurface, in: Capsule())
                        }
                        .padding(.horizontal, 9)
                        .padding(.vertical, 9)
                        .frame(maxWidth: .infinity, minHeight: 86)
                        .background(
                            playing
                                ? progress.theme.successSurface
                                : (isWeak ? progress.theme.reminderSurface : progress.theme.insetSurface),
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                        .overlay(
                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                .strokeBorder(
                                    playing
                                        ? progress.theme.success.opacity(0.4)
                                        : (isWeak ? progress.theme.reminder.opacity(0.35) : progress.theme.outline.opacity(0.8)),
                                    lineWidth: playing ? 1.5 : 1
                                )
                        )
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("\(playing ? "停止" : "重听")\(name)，\(segment.score) 分\(isWeak ? "，建议重听" : "")")
                }
            }

            Text("声音相似度也会受嗓音、麦克风和环境噪声影响，仅供跟读参考。")
                .font(.caption2)
                .foregroundStyle(progress.theme.mutedInk)
        }
    }

    // MARK: - AI Coordination Helpers

    private func reloadAIConfiguration() {
        resetAIComparison()
        configuredProviders = cloudEnabled ? StudyAIProvider.allCases.filter { provider in
            (try? provider.endpoint(gateway: aiGateway)) != nil &&
                (try? StudyAIKeychain.read(for: provider)) != nil
        } : []
    }

    private func resetAIComparison() {
        selectedToken = nil
        localRequest = nil
        localResult = nil
        showsAIProviders = false
        aiRequest = nil
        aiResults = [:]
        lastCloudProvider = nil
    }

    private func startLocalASRComparison(recording: URL) {
        guard localASREnabled, localASR.isInstalled, recorder.completedRecordingURL == recording,
              canRecognize(recording), localRequest == nil else { return }
        selectedToken = nil
        localResult = nil
        localRequest = LocalASRRequest(recording: recording, expected: hebrew, acceptedSpellings: acceptedSpellings)
    }

    private func canRecognize(_ recording: URL) -> Bool {
        guard let comparison, comparison.recording == recording else { return false }
        switch comparison.result {
        case .failure(.tooShort), .failure(.tooQuiet), .failure(.unreadable): return false
        default: return true
        }
    }

    private func startAIComparison(recording: URL, provider: StudyAIProvider) {
        guard aiEnabled, recorder.completedRecordingURL == recording, canRecognize(recording),
              configuredProviders.contains(provider), aiRequest == nil else { return }
        selectedToken = nil
        aiResults.removeValue(forKey: provider)
        lastCloudProvider = provider
        aiRequest = AIRequest(recording: recording, expected: hebrew, acceptedSpellings: acceptedSpellings, provider: provider,
                              openRouterModel: openRouterModel, gateway: aiGateway)
    }

    private var aiUploadDisclosure: String {
        var sections = [studyL10n("所选服务将收到本次录音并进行转写。Alef 会在设备上将转写结果与原句对比。服务可能留存录音并按用量计费。")]
        if configuredProviders.contains(.openRouter) {
            sections.append(studyL10n("OpenRouter 会将录音路由至 %@ 的服务提供方。", openRouterModel.title))
        }
        if configuredProviders.contains(.aliyun),
           let endpoint = try? StudyAIProvider.aliyun.endpoint(gateway: aiGateway),
           let host = endpoint.host {
            sections.append(studyL10n("阿里云选项会先将录音发送至你配置的网关 %@。", host))
        }
        return sections.joined(separator: "\n")
    }
}
