import AVFAudio
import CryptoKit
import Foundation
import Observation
import UserNotifications
import XCTest
@testable import App

final class StudyAudioTests: XCTestCase {
    @MainActor
    func testLeavingPageStopsOnlyPlaybackOwnedByThatPage() async {
        let firstPage = UUID()
        let secondPage = UUID()
        let audio = StudyAudio(recordings: [
            "first": "audio/correct.wav",
            "second": "audio/wrong.wav"
        ])
        defer { audio.stop() }

        audio.speak("first", rate: 1, bundledOnly: true, scope: firstPage)
        XCTAssertEqual(audio.playbackScope, firstPage)
        audio.stop(scope: firstPage)
        let stopped = await audio.waitForPronunciationToFinish(scope: firstPage)
        XCTAssertFalse(stopped)
        XCTAssertNil(audio.playingPronunciation)

        audio.speak("first", rate: 1, bundledOnly: true, scope: firstPage)
        let firstCancellationID = audio.playbackCancellationID
        audio.speak("second", rate: 1, bundledOnly: true, scope: secondPage)
        let cancellationID = audio.playbackCancellationID
        XCTAssertNotEqual(cancellationID, firstCancellationID)
        audio.stop(scope: firstPage)
        XCTAssertEqual(audio.playbackScope, secondPage)
        XCTAssertEqual(audio.playbackCancellationID, cancellationID)
        let finished = await audio.waitForPronunciationToFinish(scope: secondPage)
        XCTAssertTrue(finished)
        XCTAssertNil(audio.playbackError)
        audio.stop(scope: secondPage)
        XCTAssertNil(audio.playingPronunciation)
        XCTAssertNotEqual(audio.playbackCancellationID, cancellationID)
    }

    @MainActor
    func testWaitingIncludesOpeningTheRecordingAndReportsItsFailure() async {
        let scope = UUID()
        let audio = StudyAudio(recordings: ["missing": "audio/missing-test-recording.wav"])
        audio.speak("missing", rate: 1, bundledOnly: true, scope: scope)

        let finished = await audio.waitForPronunciationToFinish(scope: scope)

        XCTAssertTrue(finished)
        XCTAssertEqual(audio.playbackError, "无法播放此发音的内置音频。")
        XCTAssertNil(audio.playingPronunciation)
    }
}

final class StudyCourseAudioStorageTests: XCTestCase {
    func testPublishedAudioCatalogHasASeparateGitHubHostForFallback() throws {
        let published = try XCTUnwrap(URL(string: "https://raw.githubusercontent.com/xxm-666/Alef/course-audio-catalog/catalog.json"))
        let configured = try XCTUnwrap(URL(string: "https://audio.example.org/catalog.json"))
        let requests = StudyCourseAudioCatalog.requests(for: published)

        XCTAssertEqual(requests.map(\.url?.host), ["raw.githubusercontent.com", "api.github.com"])
        XCTAssertEqual(requests.last?.url?.query, "ref=course-audio-catalog")
        XCTAssertEqual(requests.last?.value(forHTTPHeaderField: "Accept"), "application/vnd.github.raw+json")
        XCTAssertEqual(StudyCourseAudioCatalog.requests(for: configured).map(\.url), [configured])
    }

    func testInvalidUpdateLeavesOfflinePackPlayable() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let storage = StudyCourseAudioStorage(directory: directory.appendingPathComponent("audio"))
        let clip = Data([0xff, 0xfb, 0x90, 0xc0])
        let name = hash(clip) + ".mp3"
        let text = "הקדמתם."
        let first = directory.appendingPathComponent("original")
        let data = try pack(text: text, filename: name, clip: clip)
        try data.write(to: first)
        let offer = StudyCourseAudioOffer(bytes: data.count, sha256: hash(data), recordingCount: 1)
        let job = StudyCourseAudioJob(unitID: "c2-u01", offer: offer)
        let installed = try storage.install(job, from: first)
        XCTAssertEqual(installed.recordings[text], name)
        let installedClip = storage.clipURL(unitID: job.unitID, offer: offer, name: name)
        XCTAssertEqual(try Data(contentsOf: installedClip), clip)

        let broken = directory.appendingPathComponent("update")
        let badData = try pack(text: text, filename: "../outside.mp3", clip: clip)
        try badData.write(to: broken)
        let badOffer = StudyCourseAudioOffer(bytes: badData.count, sha256: hash(badData), recordingCount: 1)
        XCTAssertThrowsError(try storage.install(StudyCourseAudioJob(unitID: job.unitID, offer: badOffer), from: broken))
        XCTAssertEqual(storage.installedPacks()[job.unitID]?.offer, offer)
        XCTAssertEqual(try Data(contentsOf: installedClip), clip)

        try storage.remove(unitID: job.unitID)
        XCTAssertTrue(storage.installedPacks().isEmpty)
    }

    func testInstalledPacksRejectsPackWhenClipFileIsMissing() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let storage = StudyCourseAudioStorage(directory: directory.appendingPathComponent("audio"))
        let clip = Data([0xff, 0xfb, 0x90, 0xc0])
        let name = hash(clip) + ".mp3"
        let text = "שלום"
        let archive = directory.appendingPathComponent("pack")
        let data = try pack(text: text, filename: name, clip: clip)
        try data.write(to: archive)
        let offer = StudyCourseAudioOffer(bytes: data.count, sha256: hash(data), recordingCount: 1)
        let job = StudyCourseAudioJob(unitID: "b2-u01", offer: offer)
        _ = try storage.install(job, from: archive)
        XCTAssertEqual(storage.installedPacks()[job.unitID]?.offer, offer)

        try FileManager.default.removeItem(at: storage.clipURL(unitID: job.unitID, offer: offer, name: name))
        XCTAssertNil(storage.installedPacks()[job.unitID])
    }

    func testAudioCleanupRejectsStaleInstallButAllowsNewDownload() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let storage = StudyCourseAudioStorage(directory: directory.appendingPathComponent("audio"))
        let delegateCopy = storage
        let clip = Data([0xff, 0xfb, 0x90, 0xc0])
        let name = hash(clip) + ".mp3"
        let data = try pack(text: "שלום", filename: name, clip: clip)
        let archive = directory.appendingPathComponent("download")
        try data.write(to: archive)
        let offer = StudyCourseAudioOffer(bytes: data.count, sha256: hash(data), recordingCount: 1)
        let job = StudyCourseAudioJob(unitID: "c1-u01", offer: offer)
        let oldGeneration = delegateCopy.generation
        try storage.save(job, for: 7)
        _ = try delegateCopy.install(job, from: archive, generation: oldGeneration)
        try storage.removeAll()
        XCTAssertNotEqual(delegateCopy.generation, oldGeneration)
        XCTAssertThrowsError(try delegateCopy.install(job, from: archive, generation: oldGeneration)) {
            XCTAssertTrue($0 is CancellationError)
        }
        XCTAssertTrue(StudyCourseAudioStorage(directory: storage.directory).installedPacks().isEmpty)
        XCTAssertFalse(FileManager.default.fileExists(atPath: storage.clipURL(unitID: job.unitID, offer: offer, name: name).path))
        try storage.save(job, for: 7)
        delegateCopy.clearJob(7, generation: oldGeneration)
        let url = URL(string: "https://example.com/\(offer.filename(for: job.unitID))")
        XCTAssertNotNil(storage.job(for: 7, requestURL: url))
        _ = try delegateCopy.install(job, from: archive, generation: storage.generation)
        XCTAssertEqual(storage.installedPacks()[job.unitID]?.offer, offer)
    }

    func testStorageRemoveAllClearsAllPacksAndMissingUnitIsSafe() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }
        let storage = StudyCourseAudioStorage(directory: directory.appendingPathComponent("audio"))

        // Calling remove / removeAll before anything is installed must succeed cleanly.
        try storage.remove(unitID: "c1-u99")
        try storage.removeAll()

        let clip = Data([0xff, 0xfb, 0x90, 0xc0])
        let name = hash(clip) + ".mp3"
        let archive = directory.appendingPathComponent("pack")
        let data = try pack(text: "שלום", filename: name, clip: clip)
        try data.write(to: archive)
        let offer = StudyCourseAudioOffer(bytes: data.count, sha256: hash(data), recordingCount: 1)

        _ = try storage.install(StudyCourseAudioJob(unitID: "c1-u01", offer: offer), from: archive)
        _ = try storage.install(StudyCourseAudioJob(unitID: "pack-top1000", offer: offer), from: archive)
        try storage.save(StudyCourseAudioJob(unitID: "c1-u02", offer: offer), for: 7)
        XCTAssertEqual(storage.installedPacks().count, 2)

        try storage.removeAll()
        XCTAssertTrue(storage.installedPacks().isEmpty)
        XCTAssertNil(storage.job(for: 7, requestURL: URL(string: "https://example.com/\(offer.filename(for: "c1-u02"))")))
    }

    func testDigestAndUnitIDValidationRejectInvalidInputs() {
        let validDigest = String(repeating: "a", count: 64)
        XCTAssertTrue(StudyCourseAudioOffer.isDigest(validDigest))
        XCTAssertFalse(StudyCourseAudioOffer.isDigest(String(repeating: "A", count: 64)))
        XCTAssertFalse(StudyCourseAudioOffer.isDigest(String(repeating: "a", count: 63)))
        XCTAssertFalse(StudyCourseAudioOffer.isDigest(validDigest + "\n"))

        XCTAssertTrue(StudyCourseAudioJob.isUnitID("b2-u01"))
        XCTAssertFalse(StudyCourseAudioJob.isUnitID(""))
        XCTAssertFalse(StudyCourseAudioJob.isUnitID("B2-u01"))
        XCTAssertFalse(StudyCourseAudioJob.isUnitID("../b2-u01"))
        XCTAssertFalse(StudyCourseAudioJob.isUnitID(String(repeating: "a", count: 65)))
    }

    func testAudioIndexIncrementalUpdatesMatchFullRebuild() {
        let shaA = String(repeating: "1", count: 64)
        let shaB = String(repeating: "2", count: 64)
        let shaB2 = String(repeating: "3", count: 64)
        let clipA = String(repeating: "a", count: 64) + ".mp3"
        let clipB = String(repeating: "b", count: 64) + ".mp3"
        let clipC = String(repeating: "c", count: 64) + ".mp3"

        let packA = StudyCourseAudioInstallation(
            offer: StudyCourseAudioOffer(bytes: 100, sha256: shaA, recordingCount: 2),
            recordings: ["shared": clipA, "onlyA": clipA]
        )
        let packB = StudyCourseAudioInstallation(
            offer: StudyCourseAudioOffer(bytes: 120, sha256: shaB, recordingCount: 2),
            recordings: ["shared": clipB, "onlyB": clipB]
        )

        var installed: [String: StudyCourseAudioInstallation] = ["a1-u01": packA]
        var index = StudyCourseAudioIndex(installed: installed)
        installed["b2-u01"] = packB
        index.apply(unitID: "b2-u01", from: nil, to: packB, installed: installed)
        XCTAssertEqual(index.clips, StudyCourseAudioIndex(installed: installed).clips)
        XCTAssertEqual(index["shared"], StudyCourseAudioIndex.Clip(unitID: "b2-u01", sha256: shaB, filename: clipB))

        // Lower unit ID must not override a higher unit ID's shared clip during incremental apply.
        let packAUpdated = StudyCourseAudioInstallation(
            offer: StudyCourseAudioOffer(bytes: 110, sha256: shaA, recordingCount: 2),
            recordings: ["shared": clipC, "onlyA": clipC]
        )
        installed["a1-u01"] = packAUpdated
        index.apply(unitID: "a1-u01", from: packA, to: packAUpdated, installed: installed)
        XCTAssertEqual(index.clips, StudyCourseAudioIndex(installed: installed).clips)
        XCTAssertEqual(index["shared"]?.unitID, "b2-u01")
        XCTAssertEqual(index["onlyA"]?.filename, clipC)

        // Dropping a key in an updated pack falls back to lower unit's clip cleanly.
        let packBTrimmed = StudyCourseAudioInstallation(
            offer: StudyCourseAudioOffer(bytes: 90, sha256: shaB2, recordingCount: 1),
            recordings: ["onlyB": clipB]
        )
        installed["b2-u01"] = packBTrimmed
        index.apply(unitID: "b2-u01", from: packB, to: packBTrimmed, installed: installed)
        XCTAssertEqual(index.clips, StudyCourseAudioIndex(installed: installed).clips)
        XCTAssertEqual(index["shared"], StudyCourseAudioIndex.Clip(unitID: "a1-u01", sha256: shaA, filename: clipC))
    }

    func testLocalASRModelMetadataAndStorageVerification() throws {
        let model = StudyLocalASRModel.ivritTurboQ5
        XCTAssertTrue(StudyCourseAudioOffer.isDigest(model.sha256))
        XCTAssertGreaterThan(model.bytes, 500_000_000)
        XCTAssertGreaterThanOrEqual(model.downloadURLs.count, 2)
        XCTAssertTrue(model.downloadURLs.allSatisfy { $0.scheme == "https" })

        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }

        let payload = Data(repeating: 0x5A, count: 4096)
        let digest = hash(payload)
        let testModel = StudyLocalASRModel(
            id: "test-ivrit-q5",
            title: "Test Ivrit",
            filename: "test-q5_0.bin",
            bytes: Int64(payload.count),
            sha256: digest,
            downloadURLs: model.downloadURLs
        )
        let storage = StudyLocalASRStorage(directory: directory.appendingPathComponent("LocalASR"))
        XCTAssertNil(storage.installedModel(matching: testModel))

        let badSizeFile = directory.appendingPathComponent("bad-size.bin")
        try Data(repeating: 0x5A, count: 1024).write(to: badSizeFile)
        XCTAssertThrowsError(try storage.install(from: badSizeFile, model: testModel)) { error in
            XCTAssertEqual(error as? StudyLocalASRError, .invalidDownload)
        }

        let badDigestFile = directory.appendingPathComponent("bad-digest.bin")
        try Data(repeating: 0xA5, count: payload.count).write(to: badDigestFile)
        XCTAssertThrowsError(try storage.install(from: badDigestFile, model: testModel)) { error in
            XCTAssertEqual(error as? StudyLocalASRError, .verificationFailed)
        }

        let validFile = directory.appendingPathComponent("valid.bin")
        try payload.write(to: validFile)
        let installed = try storage.install(from: validFile, model: testModel)
        XCTAssertEqual(installed.sha256, digest)
        XCTAssertEqual(storage.installedModel(matching: testModel), installed)
        XCTAssertEqual(try Data(contentsOf: storage.modelURL(for: testModel.filename)), payload)

        try FileManager.default.removeItem(at: storage.modelURL(for: testModel.filename))
        XCTAssertNil(storage.installedModel(matching: testModel))

        let staged = try storage.stage(from: validFile, model: testModel, moveSource: true)
        XCTAssertNil(storage.installedModel(matching: testModel))
        XCTAssertFalse(FileManager.default.fileExists(atPath: validFile.path))
        _ = try storage.commit(staged, model: testModel)
        XCTAssertEqual(storage.installedModel(matching: testModel), installed)
        try storage.remove()
        XCTAssertNil(storage.installedModel(matching: testModel))
    }

    func testLocalASRDecodesSampleAudioTo16kMonoPCM() throws {
        let directory = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: directory) }

        let url = directory.appendingPathComponent("sample.wav")
        let format = try XCTUnwrap(AVAudioFormat(standardFormatWithSampleRate: 24_000, channels: 1))
        let frameCount: AVAudioFrameCount = 2_400 // 0.1s at 24kHz
        let buffer = try XCTUnwrap(AVAudioPCMBuffer(pcmFormat: format, frameCapacity: frameCount))
        buffer.frameLength = frameCount
        if let channel = buffer.floatChannelData?[0] {
            for i in 0 ..< Int(frameCount) {
                channel[i] = sinf(Float(i) * 2 * .pi * 440 / 24_000) * 0.5
            }
        }
        do {
            let file = try AVAudioFile(forWriting: url, settings: format.settings)
            try file.write(from: buffer)
        }

        let samples = try StudyLocalWhisperEngine.decodePCM16kMono(from: url)
        // 0.1s at 16kHz should produce ~1600 samples.
        XCTAssertTrue((1_400 ... 1_800).contains(samples.count), "Unexpected sample count: \(samples.count)")
        XCTAssertTrue(samples.contains { abs($0) > 0.1 })
    }

    private func hash(_ data: Data) -> String {
        SHA256.hash(data: data).map { String(format: "%02x", $0) }.joined()
    }

    private func pack(text: String, filename: String, clip: Data) throws -> Data {
        let manifest = try JSONSerialization.data(withJSONObject: [
            "files": [["name": filename, "bytes": clip.count]], "recordings": [text: filename],
        ])
        var size = UInt32(manifest.count).bigEndian
        return withUnsafeBytes(of: &size) { Data($0) } + manifest + clip
    }
}

final class AlefCoreTests: XCTestCase {
    private var suiteName = ""
    private var defaults: UserDefaults!
    private var progress: StudyProgress!
    private var gregorianUtc: Calendar!

    override func setUp() {
        super.setUp()
        suiteName = "com.xxm666.alef.tests.\(UUID().uuidString)"
        defaults = UserDefaults(suiteName: suiteName)!
        defaults.removePersistentDomain(forName: suiteName)
        progress = StudyProgress(defaults: defaults)
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(secondsFromGMT: 0)!
        gregorianUtc = calendar
    }

    override func tearDown() {
        defaults.removePersistentDomain(forName: suiteName)
        defaults = nil
        progress = nil
        super.tearDown()
    }

    func testCombinedVocabularyKeepsDistinctSensesAndRemovesExplicitAliases() {
        let primary = makeWord(id: "lemata", hebrew: "לְמַטָּה", unpointed: "למטה")
        let alias = makeWord(id: "lematah", hebrew: "לְמַטָּה", unpointed: "למטה", equivalentTo: primary.id)
        let verb = makeWord(id: "mishtamesh", hebrew: "מִשְׁתַּמֵּשׁ", unpointed: "משתמש")
        let noun = makeWord(id: "pack_tech_mishtamesh", hebrew: "מִשְׁתַּמֵּשׁ", unpointed: "משתמש")

        XCTAssertEqual(StudyContent.uniqueVocabulary([primary, alias, verb, noun]).map(\.id),
                       [primary.id, verb.id, noun.id])
        XCTAssertEqual(StudyContent.uniqueVocabulary([alias]).map(\.id), [alias.id])
    }

    func testRetiredVocabularyIdsPreserveSavedWordState() {
        let retired = "pack_coll_yofi"
        let current = "yofi"
        let date = Date(timeIntervalSince1970: 1_700_000_000)
        let review = ReviewSchedule(nextReviewAt: 1_700_086_400_000, intervalDays: 1, updatedAt: date)
        progress.write([retired, current], for: "alef.favoriteWords.v1")
        progress.write([retired: Mastery.mastered, current: .learning], for: "alef.wordMastery.v1")
        progress.write([retired: review], for: "alef.wordSrs.v1")
        progress.write(DailyVocabularyPlan(day: DailyVocabularyPlan.dayKey(for: date), groups: [
            DailyVocabularyGroup(wordIds: [retired, current, "shalom"], studied: 2),
        ]), for: DailyVocabularyPlan.storageKey)
        progress.write(StudyReviewBatch(kind: .spelling, itemIDs: [retired, current]), for: StudyReviewBatch.storageKey)

        let loaded = StudyProgress(defaults: defaults, wordIDs: [current, "shalom"], retiredWordIds: [retired: current])
        XCTAssertEqual(loaded.favorites, [current])
        XCTAssertEqual(loaded.wordMastery, [current: .mastered])
        XCTAssertEqual(loaded.schedule, [current: review])
        XCTAssertEqual(loaded.dailyVocabulary.groups.first?.wordIds, [current, "shalom"])
        XCTAssertEqual(loaded.dailyVocabulary.groups.first?.studied, 1)
        XCTAssertTrue(loaded.dailyVocabulary.isValid)
        let batch: StudyReviewBatch? = loaded.read(StudyReviewBatch.storageKey, default: nil)
        XCTAssertEqual(batch?.itemIDs, [current])
    }

    func testAliasesShareMasteryFavoritesAndOptionsWithoutChangingTopicText() throws {
        let content = try StudyContent.load()
        let alias = try XCTUnwrap(content.word(for: "pack_coll_betach"))
        let primary = try XCTUnwrap(content.word(for: "betach"))
        XCTAssertNotEqual(alias.id, primary.id)
        XCTAssertEqual(alias.studyID, primary.id)
        let learner = StudyProgress(defaults: defaults, wordIDs: Set(content.uniqueWords.map(\.studyID)),
                                    retiredWordIds: content.studyWordRedirects)
        let start = makeDate(year: 2026, month: 11, day: 1)
        learner.setDailyVocabularyPack("pack_beginner", words: [alias, primary], date: start)
        XCTAssertEqual(learner.dailyVocabulary.groups.flatMap(\.wordIds), [primary.id])
        learner.setWord(alias.id, mastery: .mastered, date: start)
        learner.toggleFavorite(alias.id)
        XCTAssertEqual(learner.favorites, [primary.id])
        XCTAssertEqual(learner.effectiveWordMastery(primary.id, at: start), .mastered)
        XCTAssertEqual(learner.effectiveWordMastery(alias.id, at: start), .mastered)
        XCTAssertEqual(learner.schedule.count, 1)
        XCTAssertEqual(content.dueWords(in: learner, at: .distantFuture).map(\.id), [primary.id])
        XCTAssertFalse(content.distractors(for: primary, listening: false).contains { $0.studyID == primary.id })
        XCTAssertFalse(content.distractors(for: alias, listening: true).contains { $0.studyID == primary.id })
        for pack in content.wordPacks(in: learner) where pack.kind == .words {
            let ids = content.dailyVocabularyWords(in: learner, packId: pack.id).map(\.studyID)
            XCTAssertEqual(ids.count, Set(ids).count, pack.id)
        }
    }

    func testAliasMigrationPrefersVersionAndRetainsSplitLegacyDataAndActiveGroups() throws {
        let primary = "betach", alias = "pack_coll_betach"
        let key = "alef.wordSrs.v1", levels = "alef.wordMastery.v1"
        let encoder = JSONEncoder()
        let decoder = JSONDecoder()
        let earlier = ReviewSchedule(nextReviewAt: 1_700_086_400_000, intervalDays: 1)
        let later = ReviewSchedule(nextReviewAt: 1_700_172_800_000, intervalDays: 1)
        let plan = DailyVocabularyPlan(day: "2026-11-10", groups: [
            DailyVocabularyGroup(wordIds: [primary]),
            DailyVocabularyGroup(wordIds: [alias, "shalom"], studied: 2, choices: .init(wordCount: 2))
        ])
        var source = [
            key: try encoder.encode([primary: earlier, alias: later]),
            levels: try encoder.encode([primary: Mastery.learning, alias: .mastered]),
            DailyVocabularyPlan.storageKey: try encoder.encode(plan)
        ]
        func normalized() -> [String: Data] {
            StudyProgress.normalizedWordIDs(in: source, redirects: [alias: primary])
        }
        let migrated = normalized()
        XCTAssertEqual(try decoder.decode([String: ReviewSchedule].self, from: XCTUnwrap(migrated[key])), [primary: later])
        let saved = try decoder.decode(DailyVocabularyPlan.self, from: XCTUnwrap(migrated[DailyVocabularyPlan.storageKey]))
        XCTAssertTrue(saved.isValid)
        XCTAssertEqual(saved.groups.first?.wordIds, [primary, "shalom"])
        XCTAssertEqual(saved.groups.first?.choices, plan.groups.last?.choices)
        source[StudySyncMerger.itemVersionsKey] = try encoder.encode([key: [primary: 12, alias: 8]])
        XCTAssertEqual(try decoder.decode([String: ReviewSchedule].self, from: XCTUnwrap(normalized()[key])), [primary: earlier])
        source[StudySyncMerger.itemVersionsKey] = nil
        source[key] = try encoder.encode([primary: earlier])
        source[levels] = try encoder.encode([alias: Mastery.learning])
        let combined = normalized()
        XCTAssertEqual(try decoder.decode([String: Mastery].self, from: XCTUnwrap(combined[levels])), [primary: .learning])
        XCTAssertEqual(try decoder.decode([String: ReviewSchedule].self, from: XCTUnwrap(combined[key])), [primary: earlier])
    }

    func testOldAliasSnapshotCannotReviveClearedReviewOrFavorite() throws {
        let oldID = "pack_coll_yofi"
        let id = "yofi"
        let date = makeDate(year: 2026, month: 11, day: 1)
        progress.setWord(oldID, mastery: .mastered, date: date)
        progress.toggleFavorite(oldID)
        let old = try progress.encodeSyncDocument(entries: progress.syncSnapshot(), updatedAt: progress.localUpdatedAt)
        let current = StudyProgress(defaults: defaults, wordIDs: [id], retiredWordIds: [oldID: id])
        XCTAssertEqual(current.favorites, [id])
        current.setWord(id, mastery: .unlearned, date: date.addingTimeInterval(60))
        current.toggleFavorite(id)
        for _ in 0..<2 {
            let result = try StudySyncMerger.prepare(local: current.syncSnapshot(), localTime: current.localUpdatedAt,
                                                     remoteData: old, redirects: current.wordIDRedirects, now: date)
            XCTAssertNotNil(result.upload)
            current.applySyncedEntries(result.entries, updatedAt: result.updatedAt)
            XCTAssertNil(current.schedule[id])
            XCTAssertEqual(current.effectiveWordMastery(id), .unlearned)
            XCTAssertTrue(current.favorites.isEmpty)
            let versions = try JSONDecoder().decode([String: [String: Int64]].self,
                from: XCTUnwrap(result.entries[StudySyncMerger.itemVersionsKey]))
            for key in ["alef.wordSrs.v1", "alef.favoriteWords.v1"] {
                XCTAssertNil(versions[key]?[oldID])
                XCTAssertNotNil(versions[key]?[id])
            }
        }
    }

    func testFreeEditionKeepsTheCompleteBeginnerPathAndPreservesPaidStudyData() throws {
        let content = try StudyContent.load()
        progress = StudyProgress(defaults: defaults, wordIDs: Set(content.uniqueWords.map(\.studyID)),
                                 retiredWordIds: content.studyWordRedirects)
        let free = content.edition(hasFullAccess: false)
        let freeWordIDs = Set(free.words.map(\.id))
        let paidPack = try XCTUnwrap(content.wordPack(id: "cat_news"))
        let paidWord = try XCTUnwrap(content.words(inPack: paidPack.id).first { !freeWordIDs.contains($0.id) })
        let date = makeDate(year: 2026, month: 11, day: 28)

        XCTAssertTrue(Set(content.learningPath.flatMap(\.wordIds)).isSubset(of: freeWordIDs))
        XCTAssertTrue(content.learningPath.compactMap(\.readingId).allSatisfy(free.isFreeReading))
        XCTAssertTrue(content.readings.contains { !free.isFreeReading($0.id) })
        XCTAssertTrue(StudyComicScenario.telAvivCafe.isFree)
        XCTAssertFalse(StudyComicScenario.rainyTransfer.isFree)
        XCTAssertFalse(free.isFreePack(paidPack))
        XCTAssertFalse(free.rootFamilies().flatMap(\.words).contains { $0.id == paidWord.id })

        progress.setDailyVocabularyPack(paidPack.id, words: [paidWord], date: date)
        var paidPlan = progress.dailyVocabulary
        paidPlan.groups[0].studied = 1
        paidPlan.groups[0].choices = DailyVocabularyChoices(wordCount: 1)
        progress.write(paidPlan, for: DailyVocabularyPlan.storageKey)
        XCTAssertEqual(free.dailyVocabularyPack(in: progress)?.id, StudyWordPack.beginnerID)
        XCTAssertFalse(free.dailyVocabularyWords(in: progress, at: date).isEmpty)
        XCTAssertTrue(free.dailyVocabularyWords(in: progress, packId: paidPack.id, at: date).isEmpty)
        XCTAssertEqual(free.savedDailyWord(paidWord.id)?.id, paidWord.id)
        progress.prepareDailyVocabulary(words: free.dailyVocabularyWords(in: progress, at: date), date: date)
        XCTAssertEqual(progress.dailyVocabulary.groups.first, paidPlan.groups.first)
        XCTAssertEqual(progress.dailyVocabularyPackId, paidPack.id)

        progress.setWord(paidWord.id, mastery: .learning, date: date.addingTimeInterval(-172_800))
        XCTAssertFalse(free.dueWords(in: progress, at: date).contains { $0.studyID == paidWord.studyID })
        XCTAssertTrue(free.edition(hasFullAccess: true).dueWords(in: progress, at: date).contains { $0.studyID == paidWord.studyID })
    }

    func testRainyTransferKeepsTheCurrentQuestionAfterMistakesAndCompletesInOrder() {
        var session = RainyTransferSession()
        session.goToStop()
        XCTAssertEqual(session.phase, .askDriver)
        XCTAssertTrue(session.chooseLine("p-dir-1").isEmpty)
        XCTAssertNotNil(session.hint)
        XCTAssertEqual(session.phase, .askDriver)
        XCTAssertTrue(session.transcript.isEmpty)

        XCTAssertEqual(session.chooseLine("p-dir-9"), ["p-dir-9", "p-dir-10"])
        XCTAssertNil(session.hint)
        session.askWhereToTransfer()
        XCTAssertEqual(session.chooseLine("p-dir-11"), ["p-dir-11", "p-dir-12"])
        XCTAssertFalse(session.chooseStop(.library))
        session.goToStop()
        XCTAssertEqual(session.phase, .chooseStop)
        XCTAssertTrue(session.chooseStop(.market))
        session.goToStop()
        XCTAssertEqual(session.phase, .listen)

        XCTAssertFalse(session.chooseWait(10))
        session.reviewAnnouncement()
        session.reviewAnnouncement()
        XCTAssertFalse(session.chooseWait(15))
        XCTAssertEqual(session.phase, .listen)
        XCTAssertTrue(session.chooseWait(10))
        XCTAssertEqual(session.phase, .waitHere)
        session.finish()
        session.finish()
        XCTAssertEqual(session.phase, .summary)
        XCTAssertEqual(session.transcript, ["p-dir-9", "p-dir-10", "p-dir-11", "p-dir-12", "p-dir-13", "p-dir-14"])
    }

    func testRainyTransferTheaterEntryAndDialogueRecordings() throws {
        XCTAssertTrue(StudyComicScenario.allCases.contains(.rainyTransfer))
        XCTAssertEqual(StudyComicScenario.rainyTransfer.actCountBadge, "3 幕 · 公交出行")
        XCTAssertEqual(StudyComicScenario.telAvivCafe.actCountBadge, "5 幕 · 餐饮点单")
        XCTAssertEqual(StudyComicScenario.oldCityDayTrip.actCountBadge, "4 幕 · 旅行探索")

        let content = try StudyContent.load()
        let ids = Set(RainyTransferSession.lineChoices.flatMap { $0.map(\.id) })
            .union(["p-dir-10", "p-dir-12", RainyTransferSession.announcementID, RainyTransferSession.closingLineID])
        for id in ids {
            let line = try XCTUnwrap(content.phrases.first { $0.id == id })
            XCTAssertNotNil(content.audio[line.hebrew], id)
        }
    }

    func testReviewScheduleSm2ProgressionAndCaps() {
        let baseDate = makeDate(year: 2026, month: 11, day: 1)

        // New card -> .good gives 3 days, reps = 1
        let s1 = ReviewSchedule.next(from: nil, grade: .good, on: baseDate, calendar: gregorianUtc)
        XCTAssertEqual(s1.intervalDays, 3)
        XCTAssertEqual(s1.repetitions, 1)
        XCTAssertEqual(s1.lapses, 0)
        XCTAssertEqual(s1.easeFactor, 2.5, accuracy: 0.001)

        // Second .good gives 7 days, reps = 2
        let s2 = ReviewSchedule.next(from: s1, grade: .good, on: baseDate, calendar: gregorianUtc)
        XCTAssertEqual(s2.intervalDays, 7)
        XCTAssertEqual(s2.repetitions, 2)

        // Third .good gives round(7 * 2.5) = 18 days, reps = 3
        let s3 = ReviewSchedule.next(from: s2, grade: .good, on: baseDate, calendar: gregorianUtc)
        XCTAssertEqual(s3.intervalDays, 18)
        XCTAssertEqual(s3.repetitions, 3)

        // .easy increases ease up to cap and interval up to 180 days
        var current = s3
        for _ in 0..<5 {
            current = ReviewSchedule.next(from: current, grade: .easy, on: baseDate, calendar: gregorianUtc)
        }
        XCTAssertEqual(current.easeFactor, ReviewSchedule.maxEase, accuracy: 0.001)
        XCTAssertEqual(current.intervalDays, ReviewSchedule.maxIntervalDays)

        // .hard lowers ease and preserves repetitions progression
        let hard = ReviewSchedule.next(from: s1, grade: .hard, on: baseDate, calendar: gregorianUtc)
        XCTAssertEqual(hard.intervalDays, 4)
        XCTAssertEqual(hard.easeFactor, 2.35, accuracy: 0.001)
        XCTAssertEqual(hard.repetitions, 2)

        // .again resets interval and repetitions, increments lapses, and floors ease at 1.3
        var lapsed = s2
        for expectedLapse in 1...10 {
            lapsed = ReviewSchedule.next(from: lapsed, grade: .again, on: baseDate, calendar: gregorianUtc)
            XCTAssertEqual(lapsed.intervalDays, 1)
            XCTAssertEqual(lapsed.repetitions, 0)
            XCTAssertEqual(lapsed.lapses, expectedLapse)
        }
        XCTAssertEqual(lapsed.easeFactor, ReviewSchedule.minEase, accuracy: 0.001)
    }

    func testReviewScheduleBackwardCompatibleDecoding() throws {
        let legacyJson = #"{"nextReviewAt":1795392000000,"intervalDays":7}"#
        let decoded = try JSONDecoder().decode(ReviewSchedule.self, from: Data(legacyJson.utf8))
        XCTAssertEqual(decoded.nextReviewAt, 1_795_392_000_000)
        XCTAssertEqual(decoded.intervalDays, 7)
        XCTAssertEqual(decoded.easeFactor, ReviewSchedule.defaultEase, accuracy: 0.001)
        XCTAssertEqual(decoded.repetitions, 1)
        XCTAssertEqual(decoded.lapses, 0)
        XCTAssertTrue(decoded.isValid)
        XCTAssertNil(decoded.lastReview)
        XCTAssertEqual(decoded.proficiencyReferenceDate, decoded.reviewDate.addingTimeInterval(-7 * 86_400))

        let legacyLearningJson = #"{"nextReviewAt":1795392000000,"intervalDays":1}"#
        let decodedLearning = try JSONDecoder().decode(ReviewSchedule.self, from: Data(legacyLearningJson.utf8))
        XCTAssertEqual(decodedLearning.repetitions, 0)
    }

    func testManualMasteryDoesNotAdvanceSrsInterval() {
        let day1 = makeDate(year: 2026, month: 11, day: 1)
        let day2 = makeDate(year: 2026, month: 11, day: 2)

        progress.setWord("shalom", mastery: .mastered, date: day1)
        let initialWordSchedule = progress.schedule["shalom"]
        XCTAssertEqual(initialWordSchedule?.intervalDays, ReviewSchedule.rememberedIntervalDays)

        // Tapping mastered repeatedly does not extend interval
        progress.setWord("shalom", mastery: .mastered, date: day2)
        XCTAssertEqual(progress.schedule["shalom"], initialWordSchedule)

        // Real quiz progression extends beyond 30 days, manual toggle preserves existing non-due >= 30d schedule
        progress.completeReview("shalom", grade: .good, date: day2)
        let advancedWordInterval = progress.schedule["shalom"]?.intervalDays ?? 0
        XCTAssertGreaterThan(advancedWordInterval, ReviewSchedule.rememberedIntervalDays)
        progress.setWord("shalom", mastery: .mastered, date: day2)
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, advancedWordInterval)

        // Setting unlearned clears schedule
        progress.setWord("shalom", mastery: .unlearned, date: day2)
        XCTAssertNil(progress.schedule["shalom"])

        // Same manual protection applies to letters
        progress.setLetter("alef", mastery: .mastered, date: day1)
        XCTAssertEqual(progress.letterSchedule["alef"]?.intervalDays, ReviewSchedule.rememberedIntervalDays)
        progress.completeLetterReview("alef", grade: .good, date: day2)
        let advancedLetterInterval = progress.letterSchedule["alef"]?.intervalDays ?? 0
        XCTAssertGreaterThan(advancedLetterInterval, ReviewSchedule.rememberedIntervalDays)
        progress.setLetter("alef", mastery: .mastered, date: day2)
        XCTAssertEqual(progress.letterSchedule["alef"]?.intervalDays, advancedLetterInterval)
        progress.setLetter("alef", mastery: .unlearned, date: day2)
        XCTAssertNil(progress.letterSchedule["alef"])
    }

    func testCompleteAndAdjustReviewUpdatesStatsOnce() {
        let day1 = makeDate(year: 2026, month: 11, day: 1)
        let day2 = makeDate(year: 2026, month: 11, day: 2)
        let day5 = makeDate(year: 2026, month: 11, day: 5)

        progress.completeReview("shalom", grade: .good, date: day1)
        XCTAssertEqual(progress.statistics.totalReviews, 1)
        XCTAssertEqual(progress.statistics.streakDays, 1)
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 3)

        // Consecutive day review increments streakDays
        let letterBase = progress.letterSchedule["bet"]
        progress.completeLetterReview("bet", grade: .good, date: day2)
        XCTAssertEqual(progress.statistics.totalReviews, 2)
        XCTAssertEqual(progress.statistics.streakDays, 2)
        XCTAssertEqual(progress.letterSchedule["bet"]?.intervalDays, 3)

        // Adjusting a letter's grade changes its schedule without inflating review counters.
        progress.adjustLetterReview("bet", base: letterBase, grade: .hard, date: day2)
        XCTAssertEqual(progress.statistics.totalReviews, 2)
        XCTAssertEqual(progress.letterSchedule["bet"]?.intervalDays, 1)

        // Gap resets streakDays to 1
        progress.completeReview("shalom", grade: .good, date: day5)
        XCTAssertEqual(progress.statistics.totalReviews, 3)
        XCTAssertEqual(progress.statistics.streakDays, 1)
    }

    func testStaleDueReviewsAndAdjustmentsDoNotOverrideNewerSchedules() throws {
        let date = makeDate(year: 2026, month: 11, day: 1)
        progress.completeReview("shalom", grade: .good, date: date)
        progress.completeLetterReview("bet", grade: .good, date: date)
        let word = try XCTUnwrap(progress.schedule["shalom"])
        let letter = try XCTUnwrap(progress.letterSchedule["bet"])
        let due = max(word.reviewDate, letter.reviewDate)
        XCTAssertTrue(progress.submitDueReview("shalom", kind: .meaning, expected: word, grade: .good, date: due))
        XCTAssertTrue(progress.submitDueReview("bet", kind: .letters, expected: letter, grade: .good, date: due))
        let wordAfter = try XCTUnwrap(progress.schedule["shalom"])
        let letterAfter = try XCTUnwrap(progress.letterSchedule["bet"])
        let total = progress.statistics.totalReviews
        XCTAssertEqual(wordAfter.intervalDays, 7)
        XCTAssertFalse(progress.submitDueReview("shalom", kind: .spelling, expected: word, grade: .good,
                                               date: due.addingTimeInterval(12)))
        XCTAssertFalse(progress.submitDueReview("bet", kind: .letters, expected: letter, grade: .again,
                                               date: letterAfter.reviewDate))
        XCTAssertFalse(progress.adjustLetterReview("bet", base: nil, grade: .again, date: date))
        XCTAssertEqual(progress.statistics.totalReviews, total)
        XCTAssertEqual(progress.schedule["shalom"], wordAfter)
        XCTAssertEqual(progress.letterSchedule["bet"], letterAfter)
        XCTAssertTrue(progress.adjustLetterReview("bet", base: letter, grade: .hard, date: due))
        XCTAssertNotEqual(progress.letterSchedule["bet"], letterAfter)
        XCTAssertEqual(progress.statistics.totalReviews, total)
    }

    func testWordReviewAutomaticallyShortensIntervalsAfterMisses() {
        let today = makeDate(year: 2026, month: 11, day: 23)
        let tomorrow = makeDate(year: 2026, month: 11, day: 24)
        let followingDay = makeDate(year: 2026, month: 11, day: 25)
        let normalReview = makeDate(year: 2026, month: 11, day: 27)

        progress.completeReview("shalom", correct: true, date: today)
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 3)
        XCTAssertEqual(progress.schedule["shalom"]?.lastReview?.grade, .good)
        progress.completeReview("todah", correct: false, date: today)
        let missed = progress.schedule["todah"]
        XCTAssertEqual(missed?.intervalDays, 1)
        XCTAssertEqual(missed?.lastReview?.grade, .again)

        progress.completeReview("todah", correct: true, isRetry: true, date: today.addingTimeInterval(60))
        XCTAssertEqual(progress.schedule["todah"], missed)
        progress.completeReview("todah", correct: true, date: tomorrow)
        XCTAssertEqual(progress.schedule["todah"]?.intervalDays, 1)
        XCTAssertEqual(progress.schedule["todah"]?.lastReview?.grade, .hard)
        XCTAssertEqual(progress.wordMastery["todah"], .learning)
        progress.completeReview("todah", correct: true, date: followingDay)
        XCTAssertEqual(progress.schedule["todah"]?.intervalDays, 2)
        progress.completeReview("todah", correct: true, date: normalReview)
        XCTAssertEqual(progress.schedule["todah"]?.lastReview?.grade, .good)
        XCTAssertEqual(progress.wordMastery["todah"], .learning)
        XCTAssertEqual(progress.statistics.totalReviews, 6)
    }

    func testSameSessionRetriesKeepFirstReviewAndSchedule() throws {
        let now = makeDate(year: 2026, month: 11, day: 23)
        progress.completeReview("shalom", grade: .again, date: now)
        progress.completeLetterReview("bet", grade: .again, date: now)
        let word = try XCTUnwrap(progress.schedule["shalom"])
        let letter = try XCTUnwrap(progress.letterSchedule["bet"])

        progress.completeReview("shalom", grade: .good, isRetry: true, date: now.addingTimeInterval(60))
        progress.completeLetterReview("bet", grade: .good, isRetry: true, date: now.addingTimeInterval(120))

        XCTAssertEqual(progress.schedule["shalom"], word)
        XCTAssertEqual(progress.letterSchedule["bet"], letter)
        XCTAssertEqual(word.lastReview?.date, now)
        XCTAssertEqual(letter.lastReview?.grade, .again)
        XCTAssertEqual(progress.wordMastery["shalom"], .learning)
        XCTAssertEqual(progress.letterMastery["bet"], .learning)
        XCTAssertEqual(progress.statistics.totalReviews, 4)
        XCTAssertEqual(ReviewGrade.hard.mastery, .learning)
        XCTAssertEqual(ReviewGrade.good.mastery, .mastered)
        XCTAssertNil(ReviewSchedule.next(from: nil, grade: .good, on: now, recordsReview: false).lastReview)
    }

    func testTodayReviewBatchResumesAtNextUnansweredWord() throws {
        let content = try StudyContent.load()
        let now = makeDate(year: 2026, month: 11, day: 24)
        let yesterday = makeDate(year: 2026, month: 11, day: 23)
        progress.setWord("shalom", mastery: .learning, date: yesterday.addingTimeInterval(-60))
        progress.setWord("todah", mastery: .learning, date: yesterday)
        XCTAssertNil(StudyReviewOverview.startBatch(content: content, progress: progress, at: yesterday))
        XCTAssertNil(progress.reviewBatch)
        let overview = StudyReviewOverview(content: content, progress: progress, at: now, calendar: gregorianUtc)
        let batch = try XCTUnwrap(StudyReviewOverview.startBatch(content: content, progress: progress, at: now))
        XCTAssertEqual(batch.itemIDs, ["shalom", "todah"])
        XCTAssertEqual(progress.reviewBatch, batch)
        XCTAssertEqual(overview.completed, 0)
        progress.completeReview("shalom", correct: false, date: now)

        let reopened = StudyProgress(defaults: defaults)
        reopened.setLetter("alef", mastery: .learning, date: yesterday.addingTimeInterval(-120))
        let resumed = StudyReviewOverview(content: content, progress: reopened, at: now, calendar: gregorianUtc)
        XCTAssertEqual(resumed.nextBatch?.kind, .letters)
        XCTAssertEqual(resumed.savedBatch?.itemIDs, ["todah"])
        XCTAssertEqual(resumed.completed, 1)
        XCTAssertEqual(resumed.words.map(\.id), ["todah"])
        XCTAssertNotNil(resumed.nextReview)
        let resumedBatch = StudyReviewOverview.startBatch(content: content, progress: reopened, at: now)
        XCTAssertEqual(resumedBatch?.itemIDs, ["todah"])
        XCTAssertEqual(reopened.reviewBatch, resumedBatch)
    }

    func testMistakeBookSavesTypesAndOnlyClearsMatchingFormalReview() throws {
        let content = try StudyContent.load()
        let word = try XCTUnwrap(content.words.first { $0.id == "shalom" })
        let day1 = makeDate(year: 2026, month: 11, day: 23)
        let day2 = makeDate(year: 2026, month: 11, day: 24)
        let day3 = makeDate(year: 2026, month: 11, day: 25)
        let group = DailyVocabularyGroup(wordIds: [word.id], studied: 1)
        let day = DailyVocabularyPlan.dayKey(for: day1)
        progress.write(DailyVocabularyPlan(day: day, groups: [group]), for: DailyVocabularyPlan.storageKey)
        XCTAssertEqual(progress.answerDailyVocabulary(group, day: day, word: word, input: "א", date: day1)?.correct, false)
        progress.completeReview(word.id, correct: false, date: day1)
        progress.completeReview(word.id, correct: false, date: day2)
        progress.completeReview(word.id, correct: true, isRetry: true, date: day2)

        let reopened = StudyProgress(defaults: defaults)
        XCTAssertEqual(reopened.wordMistakes.first { $0.kind == .spelling }?.count, 1)
        XCTAssertEqual(reopened.wordMistakes.first { $0.kind == .meaning }?.count, 2)
        XCTAssertEqual(reopened.wordMistakes.first { $0.kind == .meaning }?.lastMissedAt, day2)
        let overview = StudyReviewOverview(content: content, progress: reopened, at: day3, calendar: gregorianUtc)
        XCTAssertEqual(overview.nextBatch?.kind, .spelling)
        let backup = try reopened.exportBackup()
        XCTAssertNotNil(try reopened.previewBackup(backup)[StudyWordMistake.storageKey])
        XCTAssertNil(reopened.syncSnapshot()[StudyWordMistake.storageKey])

        reopened.completeReview(word.id, correct: true, mistakeKind: .meaning, date: day3)
        XCTAssertEqual(reopened.wordMistakes.map(\.kind), [.spelling])
        reopened.completeReview(word.id, correct: true, mistakeKind: .spelling, date: day3)
        XCTAssertTrue(reopened.wordMistakes.isEmpty)
    }

    func testDueWordsAndLettersSorting() throws {
        let content = try StudyContent.load()
        XCTAssertEqual(content.letters.count, 22)
        XCTAssertGreaterThan(content.words.count, 1000)

        let wordA = content.words[0].id
        let wordB = content.words[1].id
        let wordC = content.words[2].id
        let now = makeDate(year: 2026, month: 11, day: 10)
        let earlier = makeDate(year: 2026, month: 11, day: 8)
        let later = makeDate(year: 2026, month: 11, day: 9)
        let future = makeDate(year: 2026, month: 11, day: 15)

        progress.write([
            wordB: ReviewSchedule(nextReviewAt: Int64(later.timeIntervalSince1970 * 1_000), intervalDays: 3),
            wordA: ReviewSchedule(nextReviewAt: Int64(earlier.timeIntervalSince1970 * 1_000), intervalDays: 1),
            wordC: ReviewSchedule(nextReviewAt: Int64(future.timeIntervalSince1970 * 1_000), intervalDays: 7),
        ], for: "alef.wordSrs.v1")

        let dueWords = content.dueWords(in: progress, at: now).map(\.id)
        XCTAssertEqual(dueWords, [wordA, wordB])

        progress.write([
            "gimel": ReviewSchedule(nextReviewAt: Int64(later.timeIntervalSince1970 * 1_000), intervalDays: 3),
            "alef": ReviewSchedule(nextReviewAt: Int64(earlier.timeIntervalSince1970 * 1_000), intervalDays: 1),
            "bet": ReviewSchedule(nextReviewAt: Int64(future.timeIntervalSince1970 * 1_000), intervalDays: 7),
        ], for: StudyProgress.letterScheduleKey)

        let dueLetters = content.dueLetters(in: progress, at: now).map(\.id)
        XCTAssertEqual(dueLetters, ["alef", "gimel"])
    }

    func testDailyVocabularyPlanStateMachine() {
        let words = (1...12).map { index in
            makeWord(id: "w\(index)", hebrew: "שָׁלוֹם", unpointed: "שלום")
        }
        let day1 = makeDate(year: 2026, month: 11, day: 1)
        let dayKey1 = DailyVocabularyPlan.dayKey(for: day1)
        progress.prepareDailyVocabulary(words: words, date: day1)

        var plan = progress.dailyVocabularyPlan(words: words, date: day1)
        XCTAssertEqual(plan.groups.count, 2)
        XCTAssertEqual(plan.groups[0].wordIds.count, 5)
        XCTAssertTrue(plan.isValid)

        // Study all 5 words in group 0
        let firstGroup = plan.groups[0]
        for _ in 0..<5 {
            XCTAssertTrue(progress.advanceDailyVocabulary(progress.dailyVocabulary.nextGroup!, day: dayKey1))
        }
        finishDailyVocabularyChoices(on: day1)

        // A correct spelling advances immediately.
        let answer = progress.answerDailyVocabulary(
            progress.dailyVocabulary.nextGroup!,
            day: dayKey1,
            word: words[0],
            input: "שלום",
            date: day1
        )
        XCTAssertEqual(answer?.correct, true)
        XCTAssertEqual(progress.dailyVocabulary.nextGroup?.feedbackPending, false)
        XCTAssertEqual(progress.dailyVocabulary.nextGroup?.answers.count, 1)
        XCTAssertEqual(progress.schedule[words[0].id]?.intervalDays, 3)

        // Cross into next day: started incomplete group 0 is preserved
        let day2 = makeDate(year: 2026, month: 11, day: 2)
        plan = progress.dailyVocabularyPlan(words: words, date: day2)
        XCTAssertEqual(plan.day, DailyVocabularyPlan.dayKey(for: day2))
        XCTAssertEqual(plan.groups.first?.wordIds, firstGroup.wordIds)
        XCTAssertTrue(plan.groups.first?.hasStarted == true)

        // Invalid plan detection
        var invalid = plan
        invalid.groupsPerDay = 99
        XCTAssertFalse(invalid.isValid)
    }

    func testWordSpellingNormalization() {
        let word = makeWord(
            id: "todah",
            hebrew: "תּוֹדָה",
            unpointed: "תודה",
            alternateSpellings: ["תוד\"ה"]
        )
        XCTAssertTrue(word.acceptsSpelling("תּוֹדָה"))
        XCTAssertTrue(word.acceptsSpelling("תודה"))
        XCTAssertTrue(word.acceptsSpelling("  תודה  "))
        XCTAssertTrue(word.acceptsSpelling("תוד״ה"))
        XCTAssertTrue(word.acceptsSpelling("תוד\"ה"))
        XCTAssertFalse(word.acceptsSpelling("שלום"))
    }

    func testDailyVocabularyChoiceStagesResumeAndGateSpelling() throws {
        let words = [
            makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום"),
            makeWord(id: "todah", hebrew: "תּוֹדָה", unpointed: "תודה"),
        ]
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: words, date: today)
        for _ in words {
            XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        }
        let initial = progress.dailyVocabulary
        let word = words[0]
        for stage in DailyVocabularyChoiceStage.allCases {
            var promptedIDs: Set<String> = []
            for offset in words.indices {
                let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
                XCTAssertEqual(group.choiceStage, stage)
                XCTAssertEqual(group.choiceOffset, offset)
                let promptedID = try XCTUnwrap(group.choiceWordID)
                promptedIDs.insert(promptedID)
                XCTAssertNil(progress.answerDailyVocabulary(group, day: day, word: word, input: "שלום", date: today))
                XCTAssertFalse(progress.advanceDailyVocabulary(group, day: day))
                XCTAssertTrue(progress.answerDailyVocabularyChoice(group, day: day, selectedWordID: word.id, date: today))
                XCTAssertFalse(progress.answerDailyVocabularyChoice(group, day: day, selectedWordID: word.id, date: today))
                let reopened = StudyProgress(defaults: defaults)
                XCTAssertEqual(reopened.dailyVocabulary, progress.dailyVocabulary)
                XCTAssertTrue(reopened.dailyVocabulary.isValid)
                XCTAssertEqual(reopened.statistics.totalReviews, stage.rawValue * words.count + offset + 1)
                XCTAssertEqual(reopened.statistics.activeStreakDays(on: today), 1)
                let pending = try XCTUnwrap(reopened.dailyVocabulary.nextGroup)
                let wasCorrect = promptedID == word.id
                let questionIndex = stage.rawValue * words.count + offset
                XCTAssertEqual(pending.choices?.answered, questionIndex + (wasCorrect ? 1 : 0))
                XCTAssertEqual(pending.choices?.selectedWordID, wasCorrect ? nil : word.id)
                if stage == .writtenMeaning && offset == 0 {
                    let merged = StudySyncMerger.merge(
                        local: [DailyVocabularyPlan.storageKey: try JSONEncoder().encode(reopened.dailyVocabulary)],
                        remote: [DailyVocabularyPlan.storageKey: try JSONEncoder().encode(initial)],
                        localUpdatedAt: 1_000, remoteUpdatedAt: 2_000
                    )
                    let saved = try XCTUnwrap(merged[DailyVocabularyPlan.storageKey])
                    XCTAssertEqual(try JSONDecoder().decode(DailyVocabularyPlan.self, from: saved), reopened.dailyVocabulary)
                }
                if wasCorrect {
                    XCTAssertFalse(progress.advanceDailyVocabulary(pending, day: day))
                    XCTAssertEqual(reopened.wordProficiency(word.id, at: today), (stage.rawValue + 1) * 4)
                    XCTAssertEqual(reopened.schedule[word.id]?.repetitions, 0)
                    XCTAssertEqual(reopened.schedule[word.id]?.intervalDays, 1)
                    XCTAssertNil(reopened.schedule[word.id]?.lastReview)
                    if stage == .writtenMeaning {
                        let tomorrow = today.addingTimeInterval(86_400)
                        XCTAssertLessThanOrEqual(reopened.wordProficiency(word.id, at: tomorrow), 4)
                        let incorrect = ReviewSchedule.next(from: reopened.schedule[word.id], grade: .again, on: today)
                        XCTAssertEqual(incorrect.proficiency(at: today), 4)
                    }
                } else {
                    XCTAssertFalse(progress.answerDailyVocabularyChoice(pending, day: day, selectedWordID: promptedID, date: today))
                    XCTAssertEqual(reopened.wordProficiency(promptedID, at: today), 0)
                    XCTAssertNil(reopened.schedule[promptedID])
                    XCTAssertTrue(progress.advanceDailyVocabulary(pending, day: day))
                    XCTAssertEqual(progress.dailyVocabulary.nextGroup?.choices?.answered, questionIndex + 1)
                    XCTAssertEqual(progress.wordProficiency(promptedID, at: today), 0)
                }
                XCTAssertNil(progress.dailyVocabulary.nextGroup?.choices?.selectedWordID)
            }
            XCTAssertEqual(promptedIDs, Set(words.map(\.id)))
        }
        let finished = progress.dailyVocabulary
        let merged = StudySyncMerger.merge(
            local: [DailyVocabularyPlan.storageKey: try JSONEncoder().encode(finished)],
            remote: [DailyVocabularyPlan.storageKey: try JSONEncoder().encode(initial)],
            localUpdatedAt: 1_000, remoteUpdatedAt: 2_000
        )
        let saved = try XCTUnwrap(merged[DailyVocabularyPlan.storageKey])
        XCTAssertEqual(try JSONDecoder().decode(DailyVocabularyPlan.self, from: saved), finished)
        let spelling = try XCTUnwrap(finished.nextGroup)
        XCTAssertNil(spelling.choiceStage)
        XCTAssertEqual(progress.answerDailyVocabulary(spelling, day: day, word: word, input: "שלום", date: today)?.correct, true)
        XCTAssertEqual(progress.wordProficiency(word.id, at: today), 30)
        XCTAssertEqual(progress.schedule[word.id]?.intervalDays, 3)
        XCTAssertEqual(progress.schedule[word.id]?.repetitions, 1)
        let last = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertEqual(progress.answerDailyVocabulary(last, day: day, word: words[1], input: "א", date: today)?.correct, false)
        let pending = try XCTUnwrap(StudyProgress(defaults: defaults).dailyVocabulary.nextGroup)
        XCTAssertTrue(pending.feedbackPending)
        XCTAssertFalse(pending.isComplete)
        XCTAssertTrue(progress.advanceDailyVocabulary(pending, day: day))
        XCTAssertNil(progress.dailyVocabulary.nextGroup)
    }

    func testDailyVocabularyUpgradesLegacyGroupsAndContinuesFromCorrectAnswers() {
        let words = [
            makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום"),
            makeWord(id: "todah", hebrew: "תּוֹדָה", unpointed: "תודה"),
            makeWord(id: "bayit", hebrew: "בַּיִת", unpointed: "בית"),
        ]
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        let pending = DailyVocabularyGroup(wordIds: ["shalom"], studied: 1)
        let activeSpelling = DailyVocabularyGroup(wordIds: ["todah"], studied: 1,
                                                  answers: [.init(input: "תודה", correct: true)], feedbackPending: true)
        var choices = DailyVocabularyChoices(wordCount: 1)
        choices.selectedWordID = "bayit"
        let activeChoice = DailyVocabularyGroup(wordIds: ["bayit"], studied: 1, choices: choices)
        let oldPlan = DailyVocabularyPlan(day: day, groups: [pending, activeSpelling, activeChoice])
        progress.write(oldPlan, for: DailyVocabularyPlan.storageKey)

        progress.prepareDailyVocabulary(words: words, date: today)

        let upgraded = progress.dailyVocabulary
        XCTAssertEqual(upgraded.groups[0].choiceStage, .writtenMeaning)
        XCTAssertEqual(upgraded.groups[0].choiceWordID, "shalom")
        XCTAssertEqual(upgraded.groups[1].answers, activeSpelling.answers)
        XCTAssertTrue(upgraded.groups[1].isComplete)
        XCTAssertEqual(upgraded.groups[2].choiceStage, .spokenWord)
        XCTAssertNil(upgraded.groups[2].choices?.selectedWordID)
        XCTAssertEqual(progress.statistics.totalReviews, 0)
        XCTAssertTrue(upgraded.isValid)
        progress.prepareDailyVocabulary(words: words, date: today)
        XCTAssertEqual(progress.dailyVocabulary, upgraded)
    }

    func testDailyVocabularyChoicesHaveDistinctLabelsAndAvoidHomophones() throws {
        let content = try StudyContent.load()
        let group = Array(content.dailyVocabularyWords(in: progress, packId: "cat_greetings").prefix(DailyVocabularyPlan.groupSize))
        let word = try XCTUnwrap(group.first)
        for stage in DailyVocabularyChoiceStage.allCases {
            let options = content.dailyVocabularyOptions(for: word, stage: stage, groupWordIDs: group.map(\.id))
            let labels = options.map { stage == .spokenWord ? $0.hebrewUnpointed : $0.meaningZh }
            XCTAssertEqual(options.count, 4)
            XCTAssertEqual(Set(labels).count, 4)
            XCTAssertEqual(options.filter { $0.id == word.id }.count, 1)
            let selected = try XCTUnwrap(options.first { $0.id != word.id })
            let restored = content.dailyVocabularyOptions(for: word, stage: stage, groupWordIDs: group.map(\.id),
                                                          selectedWordID: selected.id)
            XCTAssertTrue(restored.contains { $0.id == selected.id })
            if stage != .writtenMeaning {
                XCTAssertEqual(options.filter { $0.ipa == word.ipa }.map(\.id), [word.id])
            }
        }
    }

    func testAchievementsPersistAfterMasteryAndStreakDrop() throws {
        let letters = Set(DailyLetter.alphabet.map(\.id))
        let words = Set((1...50).map { "w\($0)" })
        let progress = StudyProgress(defaults: defaults, letterIDs: letters, wordIDs: words)
        let start = makeDate(year: 2026, month: 11, day: 1)
        XCTAssertTrue(progress.earnedAchievements.isEmpty)

        progress.write(Dictionary(uniqueKeysWithValues: letters.map { ($0, Mastery.mastered) }),
                       for: "alef.mastery.v1")
        var mastery = Dictionary(uniqueKeysWithValues: words.subtracting(["w50"]).map { ($0, Mastery.mastered) })
        mastery["obsolete-word"] = .mastered
        progress.write(mastery, for: "alef.wordMastery.v1")
        XCTAssertEqual(progress.achievementProgress.masteredWords, 49)
        XCTAssertFalse(progress.earnedAchievements.contains(.fiftyWords))
        progress.setWord("w50", mastery: .mastered, date: start)

        for offset in 1...6 {
            progress.recordStudy(on: try XCTUnwrap(gregorianUtc.date(byAdding: .day, value: offset, to: start)))
        }
        XCTAssertEqual(progress.earnedAchievements,
                       [.firstPractice, .tenLetters, .alphabet, .twentyWords, .fiftyWords, .threeDays, .sevenDays])

        let afterBreak = try XCTUnwrap(gregorianUtc.date(byAdding: .day, value: 9, to: start))
        XCTAssertEqual(progress.statistics.activeStreakDays(on: afterBreak), 0)
        progress.setLetter(try XCTUnwrap(letters.first), mastery: .learning, date: afterBreak)
        progress.setWord("w50", mastery: .learning, date: afterBreak)
        let reopened = StudyProgress(defaults: defaults, letterIDs: letters, wordIDs: words)
        XCTAssertEqual(reopened.achievementProgress.masteredLetters, 21)
        XCTAssertEqual(reopened.achievementProgress.masteredWords, 49)
        XCTAssertEqual(reopened.statistics.streakDays, 1)
        XCTAssertEqual(reopened.earnedAchievements, progress.earnedAchievements)
        XCTAssertNil(reopened.syncSnapshot()[StudyAchievement.storageKey])
    }

    func testAnswerComboBreaksOnWrongAnswerAndPersistsMilestones() throws {
        var run = StudyAnswerRun()
        for _ in 1...2 { run.record(correct: true, in: progress) }
        run.record(correct: true, in: progress, isRetry: true)
        XCTAssertEqual(run.combo, 2)
        XCTAssertEqual(run.celebration?.combo, 0)
        XCTAssertEqual(progress.achievementProgress.bestAnswerCombo, 2)
        XCTAssertFalse(progress.earnedAchievements.contains(.comboThree))

        run.record(correct: false, in: progress, isRetry: true)
        XCTAssertEqual(run.combo, 0)
        XCTAssertNil(run.celebration)
        for count in 1...11 {
            run.record(correct: true, in: progress)
            XCTAssertEqual(run.combo, count)
            XCTAssertEqual(run.celebration?.isMilestone, [3, 5, 10].contains(count))
        }
        run.clearCelebration()
        XCTAssertNil(run.celebration)
        XCTAssertEqual(run.combo, 11)
        run.record(correct: false, in: progress)
        XCTAssertEqual(run.combo, 0)

        let reopened = StudyProgress(defaults: defaults)
        XCTAssertEqual(reopened.achievementProgress.bestAnswerCombo, 11)
        XCTAssertEqual(reopened.earnedAchievements, [.comboThree, .comboFive, .comboTen])
        let backup = try reopened.previewBackup(reopened.exportBackup())
        XCTAssertNotNil(backup[StudyProgress.bestAnswerComboKey])
        XCTAssertNil(reopened.syncSnapshot()[StudyProgress.bestAnswerComboKey])
    }

    func testDailyVocabularyComboKeepsAcceptedAnswersAndResetsOnMistake() throws {
        let words = (1...5).map { makeWord(id: "w\($0)", hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: words, date: today)
        for _ in words {
            let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
            XCTAssertTrue(progress.advanceDailyVocabulary(group, day: day))
        }
        finishDailyVocabularyChoices(on: today)
        for (index, word) in words.enumerated() {
            let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
            let correct = index != 3
            let input = correct ? "שלום" : "תודה"
            XCTAssertEqual(progress.answerDailyVocabulary(group, day: day, word: word, input: input,
                                                          date: today)?.correct, correct)
            XCTAssertNil(progress.answerDailyVocabulary(group, day: day, word: word, input: input, date: today))
            let updated = progress.dailyVocabulary.groups[0]
            XCTAssertEqual(updated.answerCombo, [1, 2, 3, 0, 1][index])
            XCTAssertEqual(updated.feedbackPending, !correct)
            XCTAssertEqual(progress.advanceDailyVocabulary(updated, day: day), !correct)
        }

        let reopened = StudyProgress(defaults: defaults)
        XCTAssertEqual(reopened.achievementProgress.bestAnswerCombo, 3)
        XCTAssertTrue(reopened.earnedAchievements.contains(.comboThree))
        XCTAssertFalse(reopened.earnedAchievements.contains(.comboFive))
    }

    func testVocabularyAchievementUnlocksOnGroupCompletionAndSurvivesRollover() throws {
        let word = makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום")
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: [word], date: today)
        XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        finishDailyVocabularyChoices(on: today)
        let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertFalse(progress.earnedAchievements.contains(.firstVocabularyGroup))
        XCTAssertEqual(progress.answerDailyVocabulary(group, day: day, word: word, input: "שלום",
                                                      date: today)?.correct, true)
        XCTAssertTrue(progress.earnedAchievements.contains(.firstVocabularyGroup))

        let tomorrow = try XCTUnwrap(gregorianUtc.date(byAdding: .day, value: 1, to: today))
        progress.prepareDailyVocabulary(words: [word], date: tomorrow)
        XCTAssertEqual(progress.dailyVocabulary.completedCount, 0)
        XCTAssertTrue(StudyProgress(defaults: defaults).earnedAchievements.contains(.firstVocabularyGroup))
    }

    func testAchievementBackfillAndBackupUndo() throws {
        let oldBackup = Data(#"{"app":"Alef","version":1,"data":{"alef.studyStats.v1":{"streakDays":3,"lastActiveDate":"2026-11-01","todayReviews":1,"totalReviews":3}}}"#.utf8)
        let legacy = try progress.previewBackup(oldBackup)
        let key = StudyAchievement.storageKey

        progress.applyBackup(legacy)
        XCTAssertEqual(progress.earnedAchievements, [.firstPractice, .threeDays])
        let newBackup = try progress.exportBackup()
        XCTAssertNotNil(try progress.previewBackup(newBackup)[key])
        progress.undoBackup()
        XCTAssertTrue(progress.earnedAchievements.isEmpty)

        defaults.set(legacy, forKey: "alef.native.progress.v1")
        let upgraded = StudyProgress(defaults: defaults)
        XCTAssertEqual(upgraded.earnedAchievements, [.firstPractice, .threeDays])
        upgraded.recordStudy(on: makeDate(year: 2026, month: 11, day: 20))
        XCTAssertEqual(StudyProgress(defaults: defaults).earnedAchievements, [.firstPractice, .threeDays])
    }

    func testBackupExportPreviewApplyUndoAndLegacyCompatibility() throws {
        let day1 = makeDate(year: 2026, month: 11, day: 1)
        progress.setWord("shalom", mastery: .mastered, date: day1)
        progress.completeLetterReview("alef", grade: .easy, date: day1)
        progress.reminderPreferences = ReminderPreferences(enabled: true, hour: 9, minute: 30, onlyWhenDue: true)

        let exported = try progress.exportBackup()

        // Import into a fresh StudyProgress instance and test undo
        let targetSuite = "com.xxm666.alef.tests.restore.\(UUID().uuidString)"
        let targetDefaults = UserDefaults(suiteName: targetSuite)!
        defer { targetDefaults.removePersistentDomain(forName: targetSuite) }
        let target = StudyProgress(defaults: targetDefaults)
        target.setWord("other", mastery: .learning, date: day1)

        let preview = try target.previewBackup(exported)
        let changes = target.backupChanges(preview)
        XCTAssertTrue(changes.contains("alef.wordSrs.v1"))
        XCTAssertTrue(changes.contains(StudyProgress.letterScheduleKey))
        XCTAssertTrue(changes.contains(ReminderPreferences.storageKey))

        target.applyBackup(preview)
        XCTAssertEqual(target.schedule["shalom"], progress.schedule["shalom"])
        XCTAssertEqual(target.schedule["shalom"]?.intervalDays, ReviewSchedule.rememberedIntervalDays)
        XCTAssertEqual(target.letterSchedule["alef"]?.intervalDays, 5)
        XCTAssertEqual(target.reminderPreferences, ReminderPreferences(enabled: true, hour: 9, minute: 30, onlyWhenDue: true))

        target.undoBackup()
        XCTAssertNil(target.schedule["shalom"])
        XCTAssertNil(target.letterSchedule["alef"])
        XCTAssertEqual(target.wordMastery["other"], .learning)

        // Legacy backup without easeFactor/repetitions/lapses
        let legacyBackup = """
        {
          "app": "Alef",
          "version": 1,
          "data": {
            "alef.wordSrs.v1": {
              "shalom": { "nextReviewAt": 1795392000000, "intervalDays": 14 }
            }
          }
        }
        """
        let legacyPreview = try target.previewBackup(Data(legacyBackup.utf8))
        target.applyBackup(legacyPreview)
        XCTAssertEqual(target.schedule["shalom"]?.intervalDays, 14)
        XCTAssertEqual(target.schedule["shalom"]?.easeFactor ?? 0, 2.5, accuracy: 0.001)

        // Reject invalid backup
        XCTAssertThrowsError(try target.previewBackup(Data(#"{"app":"Other","version":1,"data":{}}"#.utf8)))
        let invalidReminderBackup = """
        {
          "app": "Alef",
          "version": 1,
          "data": {
            "alef.native.reminders.v1": { "enabled": true, "hour": 29, "minute": 0, "onlyWhenDue": false }
          }
        }
        """
        XCTAssertThrowsError(try target.previewBackup(Data(invalidReminderBackup.utf8)))
    }

    func testBackupKeepsCurrentWordAndPlanTogetherAndProtectsLaterStudyFromUndo() throws {
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        let word = makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום")
        progress.prepareDailyVocabulary(words: [word], date: today)
        let learning = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertTrue(progress.advanceDailyVocabulary(learning, day: day))
        let question = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertTrue(progress.answerDailyVocabularyChoice(question, day: day, selectedWordID: word.id, date: today))
        let currentPlan = progress.dailyVocabulary
        let currentSchedule = progress.schedule[word.id]
        let exported = try progress.exportBackup()
        let freshSuite = "com.xxm666.alef.tests.freshBackup.\(UUID().uuidString)"
        let freshDefaults = try XCTUnwrap(UserDefaults(suiteName: freshSuite))
        defer { freshDefaults.removePersistentDomain(forName: freshSuite) }
        let fresh = StudyProgress(defaults: freshDefaults)
        fresh.prepareDailyVocabulary(words: [word], date: today)
        fresh.applyBackup(try fresh.previewBackup(exported))
        XCTAssertEqual(fresh.dailyVocabulary, currentPlan)
        XCTAssertEqual(fresh.schedule[word.id], currentSchedule)
        let older = ReviewSchedule(nextReviewAt: 1_795_392_000_000, intervalDays: 14)
        let backup = ["alef.wordSrs.v1": try JSONEncoder().encode([word.id: older, "todah": older])]

        progress.applyBackup(backup)
        XCTAssertEqual(progress.dailyVocabulary, currentPlan)
        XCTAssertEqual(progress.schedule[word.id], currentSchedule)
        XCTAssertEqual(progress.schedule["todah"], older)
        let following = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertTrue(progress.answerDailyVocabularyChoice(following, day: day, selectedWordID: "todah", date: today))
        XCTAssertFalse(progress.undoBackup())
        XCTAssertEqual(progress.schedule["todah"], older)
        let laterPlan = progress.dailyVocabulary

        XCTAssertTrue(progress.backupChanges(backup, mode: .restoreSnapshot).contains(DailyVocabularyPlan.storageKey))
        progress.applyBackup(backup, mode: .restoreSnapshot)
        XCTAssertTrue(progress.dailyVocabulary.groups.isEmpty)
        XCTAssertEqual(progress.schedule[word.id], older)
        XCTAssertTrue(progress.undoBackup())
        XCTAssertEqual(progress.dailyVocabulary, laterPlan)
        XCTAssertEqual(progress.schedule[word.id], currentSchedule)
    }

    func testStudyGameRepeatsMistakeOnceWithoutChangingFirstAttemptScore() throws {
        let content = try StudyContent.load()
        let questions = StudyGame.letters.questions(in: content)
        XCTAssertEqual(questions.count, 6)
        var round = StudyGameRound(questions: Array(questions.prefix(3)))
        round.submit(correct: false)
        round.submit(correct: true)
        XCTAssertEqual(round.answered, 1)
        XCTAssertEqual(round.mistakes.count, 1)

        round.advance()
        round.submit(correct: true)
        round.advance()
        round.submit(correct: true)
        round.advance()
        XCTAssertEqual(round.current?.isRetry, true)
        XCTAssertEqual(round.score, 22)
        round.submit(correct: false)
        round.advance()
        XCTAssertNil(round.current)
        XCTAssertEqual(round.answered, 3)
        XCTAssertEqual(round.correct, 2)
        XCTAssertEqual(round.mistakes.count, 1)
        XCTAssertEqual(round.score, 22)
    }

    func testCurrentStageAndMissedWordsArePrioritized() throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.recommendedStage(in: progress))
        let firstWord = try XCTUnwrap(content.dailyVocabularyWords(in: progress, packId: "cat_greetings").first)
        XCTAssertTrue(stage.wordIds.contains(firstWord.id))

        let coreWordIDs = Set(content.learningPath.flatMap(\.wordIds))
        let missedWord = try XCTUnwrap(content.words.first {
            !coreWordIDs.contains($0.id) && $0.canPracticeSpelling && $0.hebrewUnpointed.count <= 5
        })
        progress.completeReview(missedWord.id, grade: .again)
        let firstQuestion = try XCTUnwrap(StudyGame.spelling.questions(in: content, progress: progress).first)
        guard case let .word(word, _) = firstQuestion else { return XCTFail("Expected a spelling question") }
        XCTAssertEqual(word.id, missedWord.id)
    }

    func testStudyGameSpellingTilesIncludeEveryRequiredLetter() throws {
        let content = try StudyContent.load()
        let questions = StudyGame.spelling.questions(in: content)
        XCTAssertEqual(questions.count, 6)
        for question in questions {
            guard case let .word(word, tiles) = question else {
                return XCTFail("Expected a spelling question")
            }
            var remaining = tiles
            for letter in word.hebrewUnpointed {
                let index = try XCTUnwrap(remaining.firstIndex(of: String(letter)))
                remaining.remove(at: index)
            }
            XCTAssertEqual(remaining.count, 2)
        }
    }

    func testStudyGameListeningUsesRecordedChoices() throws {
        let content = try StudyContent.load()
        let questions = StudyGame.listening.questions(in: content)
        XCTAssertEqual(questions.count, 6)
        for question in questions {
            guard case let .listening(solution, options, _) = question else {
                return XCTFail("Expected a listening question")
            }
            XCTAssertEqual(options.filter { $0.id == solution.id }.count, 1)
            XCTAssertEqual(Set(options.map(\.hebrew)).count, options.count)
            XCTAssertTrue(options.allSatisfy { content.audio[$0.audio] != nil })
        }
    }

    func testStudyGameMatchingRoundKeepsMatchesAndCountsEachAttemptOnce() throws {
        let content = try StudyContent.load()
        for deck in [StudyMatchingDeck.letters, .words] {
            let cards = deck.cards(in: content)
            XCTAssertEqual(cards.count, 8)
            let first = try XCTUnwrap(cards.first)
            let wrong = try XCTUnwrap(cards.first { $0.pair != first.pair })
            let match = try XCTUnwrap(cards.first { $0.pair == first.pair && $0.id != first.id })
            var round = StudyMatchingRound(cards: cards)
            XCTAssertNil(round.flip(first))
            XCTAssertNil(round.flip(first))
            XCTAssertEqual(round.flip(wrong), false)
            XCTAssertNil(round.flip(match))
            XCTAssertTrue(round.hasMismatch)
            round.coverMismatch()
            XCTAssertNil(round.flip(first))
            XCTAssertEqual(round.flip(match), true)
            XCTAssertEqual(round.matched, [first.id, match.id])
            XCTAssertEqual(round.attempts, 2)
            XCTAssertFalse(round.hasMismatch)
        }
    }

    func testAIProviderEndpointsAndOpenRouterRequestBody() throws {
        let openRouter = StudyAIProvider.openRouter
        XCTAssertEqual(try openRouter.endpoint(gateway: "https://example.com").host, "openrouter.ai")
        XCTAssertEqual(try openRouter.endpoint(gateway: "").path, "/api/v1/audio/transcriptions")
        XCTAssertThrowsError(try StudyAIProvider.aliyun.endpoint(gateway: "http://example.com/transcribe"))
        XCTAssertThrowsError(try StudyAIProvider.aliyun.endpoint(gateway: "https://user@example.com/transcribe"))
        XCTAssertEqual(try StudyAIProvider.aliyun.endpoint(gateway: "https://example.com/transcribe").path, "/transcribe")
        let expectedModels = ["openai/whisper-large-v3", "microsoft/mai-transcribe-2", "elevenlabs/scribe-v2", "deepgram/nova-3"]
        XCTAssertEqual(StudyOpenRouterModel.allCases.map(\.rawValue), expectedModels)
        for choice in StudyOpenRouterModel.allCases {
            let model = try XCTUnwrap(openRouter.model(openRouter: choice))
            let body = StudyAITranscription.multipart(audio: Data([0xAA, 0xBB]), model: model, boundary: "alef-test")
            let payload = String(decoding: body, as: UTF8.self)
            XCTAssertTrue(payload.contains("name=\"model\"\r\n\r\n\(choice.rawValue)\r\n"))
            XCTAssertTrue(payload.contains("name=\"language\"\r\n\r\nhe"))
            XCTAssertTrue(payload.hasSuffix("--alef-test--\r\n"))
            XCTAssertNotNil(body.range(of: Data([0xAA, 0xBB])))
        }
    }

    func testAITranscriptComparisonIgnoresHebrewMarksAndFindsWordDifferences() throws {
        let matching = try StudyAITranscript(text: "שלום, חבר!", expected: "שָׁלוֹם חָבֵר")
        XCTAssertTrue(matching.missingWords.isEmpty)
        XCTAssertTrue(matching.extraWords.isEmpty)

        let missing = try StudyAITranscript(text: "אני כאן", expected: "אני גר כאן")
        XCTAssertEqual(missing.missingWords, ["גר"])
        XCTAssertTrue(missing.extraWords.isEmpty)

        let repeated = try StudyAITranscript(text: "שלום שלום חבר", expected: "שלום חבר")
        XCTAssertEqual(repeated.extraWords, ["שלום"])
        XCTAssertTrue(repeated.missingWords.isEmpty)
        XCTAssertFalse(repeated.isExactMatch)
        XCTAssertThrowsError(try StudyAITranscript(text: " ", expected: "שלום"))
    }

    func testTranscriptAcceptsOnlyPromptSpecificApprovedSpellings() throws {
        let content = try StudyContent.load()
        func check(_ expected: String, _ unpointed: String, alternate: [String] = []) throws {
            let comparison = try StudyAITranscript(text: unpointed, expected: expected,
                                                   acceptedSpellings: [unpointed] + alternate)
            XCTAssertTrue(comparison.isExactMatch, expected)
            XCTAssertEqual(comparison.wordAccuracyScore, 100, expected)
        }
        for word in content.words {
            try check(word.hebrew, word.hebrewUnpointed, alternate: word.alternateSpellings ?? [])
        }
        for phrase in content.phrases { try check(phrase.hebrew, phrase.hebrewUnpointed) }
        for sentence in content.readings.flatMap(\.sentences) { try check(sentence.hebrew, sentence.unpointed) }
        for transcript in ["חודש", "חודש טוב טוב", "טוב חודש"] {
            let comparison = try StudyAITranscript(text: transcript, expected: "חֹדֶשׁ טוב",
                                                   acceptedSpellings: ["חודש טוב"])
            XCTAssertFalse(comparison.isExactMatch)
        }
        XCTAssertFalse(try StudyAITranscript(text: "היא", expected: "הוא", acceptedSpellings: ["הוא"]).isExactMatch)
    }

    func testASRRejectsSimilarWordsWithDifferentMeanings() throws {
        for (spoken, expected) in [("הוא", "הִיא"), ("מחר", "מְחִיר"), ("ספר", "סוֹפֵר"),
                                   ("שבע", "שָׁבוּעַ"), ("מוכרים", "מורים"), ("כותבים", "כואבים")] {
            let transcript = try StudyAITranscript(text: spoken, expected: expected)
            XCTAssertFalse(transcript.isExactMatch, spoken)
            XCTAssertEqual(transcript.wordAccuracyScore, 0, spoken)
            XCTAssertEqual(transcript.expectedTokens.first?.status, .missing)
            XCTAssertEqual(transcript.recognizedTokens.first?.status, .extra)
        }
    }

    func testAITranscriptWordTokensPreserveNiqqudAndFlagMissingOrExtraWords() throws {
        let exact = try StudyAITranscript(text: "שלום מה נשמע היום", expected: "שָׁלוֹם, מָה נִשְׁמַע הַיּוֹם?")
        XCTAssertTrue(exact.isExactMatch)
        XCTAssertEqual(exact.expectedWordCount, 4)
        XCTAssertEqual(exact.matchedWordCount, 4)
        XCTAssertEqual(exact.expectedTokens.map(\.text), ["שָׁלוֹם,", "מָה", "נִשְׁמַע", "הַיּוֹם?"])
        XCTAssertTrue(exact.expectedTokens.allSatisfy { $0.status == .matched })

        let diff = try StudyAITranscript(
            text: "אני רוצה כוס קפה מים בבקשה",
            expected: "אֲנִי רוֹצֶה כּוֹס קָפֶה עִם חָלָב בְּבַקָּשָׁה"
        )
        XCTAssertFalse(diff.isExactMatch)
        XCTAssertEqual(diff.expectedWordCount, 7)
        XCTAssertEqual(diff.matchedWordCount, 5)
        XCTAssertEqual(diff.expectedTokens.map(\.status), [.matched, .matched, .matched, .matched, .missing, .missing, .matched])
        XCTAssertEqual(diff.recognizedTokens.map(\.status), [.matched, .matched, .matched, .matched, .extra, .matched])

        XCTAssertEqual(exact.wordAccuracyScore, 100)
        XCTAssertEqual(exact.combinedScore(rhythmScore: 60), 92)
        XCTAssertEqual(diff.wordAccuracyScore, 77)
        XCTAssertEqual(diff.combinedScore(rhythmScore: 80), 78)

        let wrongWords = try StudyAITranscript(text: "בדיקה אחת שתיים", expected: "שלום חבר יקר")
        XCTAssertEqual(wrongWords.wordAccuracyScore, 0)
        XCTAssertEqual(wrongWords.combinedScore(rhythmScore: 95), 19)

        // Plene ASR output (כתיב מלא) matches pointed defective prompts (כתיב חסר)
        let plene = try StudyAITranscript(text: "בוקר טוב אימא לכולם על השולחן",
                                          expected: "בֹּקֶר טוֹב אִמָּא לְכֻלָּם עַל הַשֻּׁלְחָן")
        XCTAssertTrue(plene.isExactMatch)
        XCTAssertEqual(plene.wordAccuracyScore, 100)
    }

    func testShadowingRejectsSilenceSteadyNoiseAndShortTransients() {
        let silence = Array(repeating: Float.zero, count: 35)
        let fanNoise = Array(repeating: Float(0.012), count: 35)
        let tap = Array(repeating: Float(0.4), count: 6)
        let voice = Array(repeating: Float(0.06), count: 12)

        XCTAssertNil(StudySpeechRhythm(levels: silence, isRecording: true))
        XCTAssertNil(StudySpeechRhythm(levels: fanNoise, isRecording: true))
        XCTAssertNil(StudySpeechRhythm(levels: silence + tap + silence, isRecording: true))
        XCTAssertNotNil(StudySpeechRhythm(levels: fanNoise + voice + fanNoise, isRecording: true))
    }

    func testShadowingRejectsVeryShortFilesBeforeComparing() async throws {
        let url = FileManager.default.temporaryDirectory.appendingPathComponent("\(UUID()).wav")
        defer { try? FileManager.default.removeItem(at: url) }
        let format = try XCTUnwrap(AVAudioFormat(standardFormatWithSampleRate: 24_000, channels: 1))
        let buffer = try XCTUnwrap(AVAudioPCMBuffer(pcmFormat: format, frameCapacity: 4_800))
        buffer.frameLength = 4_800
        let samples = try XCTUnwrap(buffer.floatChannelData)
        for index in 0..<Int(buffer.frameLength) {
            samples[0][index] = index.isMultiple(of: 2) ? 0.2 : -0.2
        }
        do {
            let file = try AVAudioFile(forWriting: url, settings: format.settings)
            try file.write(from: buffer)
        }

        let result = await StudyRhythmComparison.analyze(recording: url, reference: url)
        guard case .failure(let issue) = result else { return XCTFail("An immediate stop must not produce a score") }
        XCTAssertEqual(issue, .tooShort)
    }

    func testShadowingRhythmTrimsSilenceAndDetectsTimingDifferences() throws {
        let speech = Array(repeating: Float(0.15), count: 20)
        let silence = Array(repeating: Float(0), count: 10)
        let reference = try XCTUnwrap(StudySpeechRhythm(levels: speech + silence + speech))
        let paddedRecording = try XCTUnwrap(StudySpeechRhythm(levels: silence + speech + silence + speech + silence))
        let matching = paddedRecording.compare(to: reference)
        XCTAssertEqual(matching.score, 100)
        XCTAssertEqual(matching.recordingDuration, 1, accuracy: 0.001)
        XCTAssertEqual(matching.referenceDuration, 1, accuracy: 0.001)

        let shiftedPause = try XCTUnwrap(StudySpeechRhythm(
            levels: Array(speech.prefix(10)) + silence + speech + Array(speech.prefix(10))
        ))
        XCTAssertLessThan(shiftedPause.compare(to: reference).score, matching.score)

        let faster = try XCTUnwrap(StudySpeechRhythm(levels: speech))
        XCTAssertLessThan(faster.compare(to: reference).score, matching.score)
        XCTAssertNil(StudySpeechRhythm(levels: silence + silence))
        XCTAssertNil(StudySpeechRhythm(levels: silence + [0.9] + silence))
    }

    func testShadowingAcousticComparisonFindsChangedSegmentAtEqualPace() throws {
        let levels = Array(repeating: Float(0.15), count: 30)
        let opening: [Float] = [1, 0, 0]
        let middle: [Float] = [0, 1, 0]
        let ending: [Float] = [0, 0, 1]
        let spectra = Array(repeating: opening, count: 10)
            + Array(repeating: middle, count: 10)
            + Array(repeating: ending, count: 10)
        let reference = try XCTUnwrap(StudySpeechRhythm(levels: levels, spectra: spectra))
        let unchanged = try XCTUnwrap(reference.compare(to: reference).acoustic)
        XCTAssertEqual(unchanged.segments.map(\.score), [100, 100, 100])

        let changedSpectra = Array(repeating: opening, count: 20) + Array(repeating: ending, count: 10)
        let attempt = try XCTUnwrap(StudySpeechRhythm(levels: levels, spectra: changedSpectra))
        let comparison = attempt.compare(to: reference)
        XCTAssertEqual(comparison.paceScore, 100)
        XCTAssertEqual(comparison.pauseScore, 100)
        let acoustic = try XCTUnwrap(comparison.acoustic)
        XCTAssertLessThan(acoustic.score, unchanged.score)
        XCTAssertLessThan(acoustic.segments[1].score, acoustic.segments[0].score)
        XCTAssertLessThan(acoustic.segments[1].score, acoustic.segments[2].score)
    }

    func testShadowingQualityRejectsLikelyCutoffRepeatNoiseAndClipping() throws {
        let speech = Array(repeating: Float(0.15), count: 35)
        let silence = Array(repeating: Float.zero, count: 25)
        let reference = try XCTUnwrap(StudySpeechRhythm(levels: speech + silence))
        let regular = try XCTUnwrap(StudySpeechRhythm(levels: silence + speech + silence))
        XCTAssertNil(regular.qualityIssue(comparedTo: reference))

        let cutoff = try XCTUnwrap(StudySpeechRhythm(levels: Array(speech.prefix(10))))
        XCTAssertEqual(cutoff.qualityIssue(comparedTo: reference), .possiblyCutOff)
        let capped = try XCTUnwrap(StudySpeechRhythm(levels: Array(repeating: 0, count: 465) + speech))
        XCTAssertEqual(capped.qualityIssue(comparedTo: reference), .possiblyCutOff)
        let repeated = try XCTUnwrap(StudySpeechRhythm(levels: speech + silence + speech))
        XCTAssertEqual(repeated.qualityIssue(comparedTo: reference), .possibleRepeat)
        let noisy = try XCTUnwrap(StudySpeechRhythm(levels: Array(repeating: 0.09, count: 25) + speech))
        XCTAssertEqual(noisy.qualityIssue(comparedTo: reference), .noisy)
        let clipped = try XCTUnwrap(StudySpeechRhythm(levels: speech, clippingRatio: 0.05))
        XCTAssertEqual(clipped.qualityIssue(comparedTo: reference), .clipped)
    }

    func testShadowingPlaybackRangesKeepOffsetsFromOriginalAudio() throws {
        let speech = Array(repeating: Float(0.15), count: 30)
        let silence = Array(repeating: Float.zero, count: 15)
        let spectra = Array(repeating: [Float(1), 0], count: speech.count)
        let padding = Array(repeating: [Float](), count: silence.count)
        let reference = try XCTUnwrap(StudySpeechRhythm(levels: speech, spectra: spectra))
        let padded = try XCTUnwrap(StudySpeechRhythm(levels: silence + speech, spectra: padding + spectra))
        let result = try XCTUnwrap(padded.compare(to: reference).acoustic)
        XCTAssertEqual(result.segments[0].referenceRange.lowerBound, 0, accuracy: 0.001)
        XCTAssertEqual(result.segments[0].recordingRange.lowerBound, 0.30, accuracy: 0.001)
        XCTAssertEqual(result.segments[1].recordingRange.lowerBound, 0.50, accuracy: 0.001)
        XCTAssertEqual(result.segments[2].recordingRange.upperBound, 0.90, accuracy: 0.001)
    }

    func testWidgetRoutesRoundTripAndRejectInvalidDestinations() throws {
        let routes: [StudyWidgetRoute] = [
            .letter("alef"), .word("word & form/1"), .tab(.alphabet),
            .tab(.words), .tab(.practice), .tab(.rules)
        ]
        for route in routes {
            XCTAssertEqual(StudyWidgetRoute(url: try XCTUnwrap(route.url)), route)
        }
        for url in ["alef://daily-letter/unknown", "alef://daily-word",
                    "alef://study-tab/settings", "https://study-tab/words"] {
            XCTAssertNil(StudyWidgetRoute(url: try XCTUnwrap(URL(string: url))))
        }
    }

    func testLearnedWordWidgetUsesStudyRecordsAndTwoHourSlots() throws {
        progress.setWord("study", mastery: .learning)
        progress.setWord("known", mastery: .mastered)
        progress.setWord("removed", mastery: .learning)
        progress.setWord("removed", mastery: .unlearned)

        let allWords = ["study", "new", "known", "removed"].map {
            StudyWidgetWord(id: $0, hebrew: "מִלָּה", transliteration: "mila", meaningZh: $0)
        }
        let candidates = StudyWidgetWords.candidates(for: progress.learnedWidgetWordIDs, in: allWords)
        XCTAssertEqual(candidates.map(\.id), ["known", "study"])

        let now = Date(timeIntervalSince1970: 7_199)
        let dates = StudyWidgetWords.timelineDates(from: now)
        XCTAssertEqual(dates.count, 13)
        XCTAssertEqual(dates.first, now)
        XCTAssertEqual(dates[1], Date(timeIntervalSince1970: 7_200))
        for (earlier, later) in zip(dates.dropFirst(), dates.dropFirst(2)) {
            XCTAssertEqual(later.timeIntervalSince(earlier), 7_200)
        }
        XCTAssertEqual(dates.prefix(3).map { StudyWidgetWords.word(on: $0, from: candidates)?.id },
                       ["known", "study", "known"])
        XCTAssertNil(StudyWidgetWords.word(on: now, from: []))
        XCTAssertEqual(StudyWidgetWords.word(on: dates[2], from: [candidates[1]]), candidates[1])
    }

    func testDailyWidgetIncludesOnlyWordsAvailableInTheCurrentEdition() throws {
        let content = try StudyContent.load()
        let free = content.edition(hasFullAccess: false)
        let url = try XCTUnwrap(Bundle.main.url(forResource: "widget-words", withExtension: "json", subdirectory: "StudyAssets"))
        let vocabulary = try JSONDecoder().decode([StudyWidgetWord].self, from: Data(contentsOf: url))
        let freeCandidates = StudyWidgetWords.dailyCandidates(in: vocabulary, hasFullAccess: false)
        XCTAssertEqual(Set(freeCandidates.map(\.id)), Set(free.words.map(\.id)))
        XCTAssertTrue(freeCandidates.allSatisfy { free.word(for: $0.id) != nil })
        XCTAssertEqual(StudyWidgetWords.dailyCandidates(in: vocabulary, hasFullAccess: true).map(\.id),
                       content.words.map(\.id))
    }

    func testLearnedWidgetSnapshotCanUpdateAndClearAcrossProcesses() throws {
        let file = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString)
        defer { try? FileManager.default.removeItem(at: file) }
        XCTAssertEqual(StudyWidgetWords.readIDs(from: file), [])
        XCTAssertTrue(try StudyWidgetWords.writeIDs(["alef", "shalom"], to: file))
        XCTAssertEqual(StudyWidgetWords.readIDs(from: file), ["alef", "shalom"])
        XCTAssertFalse(try StudyWidgetWords.writeIDs(["shalom", "alef"], to: file))
        XCTAssertTrue(try StudyWidgetWords.writeIDs([], to: file))
        XCTAssertEqual(StudyWidgetWords.readIDs(from: file), [])

        let group = StudyWidgetWords.groupID
        XCTAssertEqual(StudyWidgetWords.groupIdentifiers(signedGroups: ["group.other", group + ".TEAMID"]),
                       [group + ".TEAMID", group])
    }

    func testLearnedWidgetFindsSideStoreGroupWithoutInfoPlistMetadata() throws {
        let group = StudyWidgetWords.groupID
        let provisionedGroup = group + ".SIDETEAM01"
        let profile: [String: Any] = [
            "Entitlements": ["com.apple.security.application-groups": ["group.other", provisionedGroup]]
        ]
        let plist = try PropertyListSerialization.data(fromPropertyList: profile, format: .xml, options: 0)
        var wrappedProfile = Data([0x30, 0x82, 0x00])
        wrappedProfile.append(plist)
        wrappedProfile.append(Data([0x31, 0x82, 0xFF]))

        XCTAssertEqual(StudyWidgetWords.groupIdentifiers(signedGroups: [], provisioningProfile: wrappedProfile),
                       [provisionedGroup, group])
        XCTAssertEqual(StudyWidgetWords.groupIdentifiers(signedGroups: [provisionedGroup, group + ".ALTTEAM001"],
                                                         provisioningProfile: wrappedProfile),
                       [provisionedGroup, group + ".ALTTEAM001", group])
        XCTAssertEqual(StudyWidgetWords.groupIdentifiers(signedGroups: [group + ".ALTTEAM001"],
                                                         provisioningProfile: Data([0x30, 0x82])),
                       [group + ".ALTTEAM001", group])
    }

    func testDailyLetterRotationAndDeepLink() {
        XCTAssertEqual(DailyLetter.alphabet.count, 22)
        XCTAssertTrue(DailyLetter.alphabet.allSatisfy { !$0.nameZh.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty })
        let start = makeDate(year: 2026, month: 1, day: 1)
        var seen: [String] = []
        for offset in 0..<22 {
            let date = gregorianUtc.date(byAdding: .day, value: offset, to: start)!
            seen.append(DailyLetter.on(date, calendar: gregorianUtc).id)
        }
        XCTAssertEqual(Set(seen).count, 22)

        let day23 = gregorianUtc.date(byAdding: .day, value: 22, to: start)!
        XCTAssertEqual(DailyLetter.on(day23, calendar: gregorianUtc).id, seen[0])

        let alef = DailyLetter.alphabet[0]
        XCTAssertEqual(DailyLetter.id(from: alef.url!), "alef")
        XCTAssertNil(DailyLetter.id(from: URL(string: "alef://daily-letter/unknown")!))
        XCTAssertNil(DailyLetter.id(from: URL(string: "https://example.com/alef")!))
    }

    func testBackupReminderAndHapticsPersistence() throws {
        let day1 = makeDate(year: 2026, month: 11, day: 1)
        let day4 = makeDate(year: 2026, month: 11, day: 4)
        let day8 = makeDate(year: 2026, month: 11, day: 8)

        // Fresh user with no study activity should not be nagged
        XCTAssertNil(progress.backupReminderMessage(on: day1))
        XCTAssertTrue(progress.hapticsEnabled)

        // After learning progress, missing backup triggers reminder
        progress.setWord("shalom", mastery: .mastered, date: day1)
        XCTAssertNotNil(progress.backupReminderMessage(on: day1))

        // Exporting backup clears reminder until staleDays (7 days) elapses
        progress.markBackupExported(on: day1)
        XCTAssertNil(progress.backupReminderMessage(on: day4))
        XCTAssertNotNil(progress.backupReminderMessage(on: day8))

        // Haptics and lastBackupAt round-trip through JSON backup
        progress.hapticsEnabled = false
        let exported = try progress.exportBackup()

        let restoredSuite = "com.xxm666.alef.tests.p2.\(UUID().uuidString)"
        let restoredDefaults = UserDefaults(suiteName: restoredSuite)!
        defer { restoredDefaults.removePersistentDomain(forName: restoredSuite) }
        let restored = StudyProgress(defaults: restoredDefaults)
        let preview = try restored.previewBackup(exported)
        restored.applyBackup(preview)
        XCTAssertFalse(restored.hapticsEnabled)
        XCTAssertEqual(restored.lastBackupAt, Int64(day1.timeIntervalSince1970 * 1_000))
    }

    @MainActor
    func testReminderRequestGenerationAndSync() async {
        let now = makeDate(year: 2026, month: 11, day: 23, hour: 19)
        let tomorrow = makeDate(year: 2026, month: 11, day: 24, hour: 20)
        let dayAfter = makeDate(year: 2026, month: 11, day: 25, hour: 20)
        let reviews = StudyReminderReviews(wordDates: [tomorrow, dayAfter], letterDates: [])
        let noReviews = StudyReminderReviews(wordDates: [], letterDates: [])
        let disabled = ReminderPreferences(enabled: false, hour: 20, minute: 0, onlyWhenDue: false)
        let dueOnly = ReminderPreferences(enabled: true, hour: 20, minute: 0, onlyWhenDue: true)

        XCTAssertNil(StudyReminderManager.makeRequest(preferences: disabled, reviews: reviews, now: now, calendar: gregorianUtc))
        XCTAssertNil(StudyReminderManager.makeRequest(preferences: dueOnly, reviews: noReviews, now: now, calendar: gregorianUtc))

        let request = StudyReminderManager.makeRequest(preferences: dueOnly, reviews: reviews, now: now, calendar: gregorianUtc)
        let trigger = request?.trigger as? UNCalendarNotificationTrigger
        XCTAssertEqual(trigger?.repeats, false)
        XCTAssertEqual(trigger?.dateComponents.day, 24)
        XCTAssertEqual(trigger?.dateComponents.hour, 20)
        XCTAssertEqual(request?.content.title, studyL10n("Alef · 有 %lld 项复习已到期", 1))
        XCTAssertEqual(request?.identifier, StudyReminderManager.dailyReminderIdentifier)

        let late = StudyReminderReviews(wordDates: [tomorrow.addingTimeInterval(60)], letterDates: [])
        XCTAssertEqual(StudyReminderManager.nextFireDate(preferences: dueOnly, reviews: late, now: now, calendar: gregorianUtc), dayAfter)

        let alreadyDue = StudyReminderReviews(wordDates: [], letterDates: [now])
        let afterReminder = makeDate(year: 2026, month: 11, day: 23, hour: 21)
        XCTAssertEqual(StudyReminderManager.nextFireDate(preferences: dueOnly, reviews: alreadyDue,
                                                          now: afterReminder, calendar: gregorianUtc), tomorrow)

        let daily = ReminderPreferences(enabled: true, hour: 8, minute: 30, onlyWhenDue: false)
        let dailyRequest = StudyReminderManager.makeRequest(preferences: daily, reviews: noReviews, now: now, calendar: gregorianUtc)
        let dailyTrigger = dailyRequest?.trigger as? UNCalendarNotificationTrigger
        XCTAssertEqual(dailyRequest?.identifier, StudyReminderManager.dailyReminderIdentifier)
        XCTAssertEqual(dailyTrigger?.repeats, true)
        XCTAssertEqual(dailyTrigger?.dateComponents.hour, 8)
        XCTAssertEqual(dailyTrigger?.dateComponents.minute, 30)

        let mock = MockStudyNotificationCenter()
        let manager = StudyReminderManager(center: mock)
        await manager.sync(preferences: dueOnly, reviews: reviews, now: now, calendar: gregorianUtc)
        XCTAssertEqual(manager.nextScheduledDate, tomorrow)
        XCTAssertEqual(mock.addedRequests.map(\.identifier), StudyReminderManager.reminderIdentifiers)
        XCTAssertEqual(Set(mock.addedRequests.map(\.identifier)).count, 7)
        let triggers = mock.addedRequests.compactMap { $0.trigger as? UNCalendarNotificationTrigger }
        XCTAssertTrue(triggers.allSatisfy { !$0.repeats })
        XCTAssertEqual(triggers.compactMap { $0.dateComponents.day }, Array(24...30))
        XCTAssertEqual(mock.addedRequests[1].content.title, studyL10n("Alef · 有 %lld 项复习已到期", 2))

        await manager.sync(preferences: disabled, reviews: reviews, now: now, calendar: gregorianUtc)
        XCTAssertNil(manager.nextScheduledDate)
        XCTAssertEqual(mock.removedIdentifiers, [StudyReminderManager.reminderIdentifiers])
        XCTAssertEqual(mock.addedRequests.count, 7)

        let expressionOnly = StudyReminderReviews(wordDates: [], letterDates: [], expressionDates: [now])
        await manager.sync(preferences: dueOnly, reviews: expressionOnly, now: now, calendar: gregorianUtc)
        XCTAssertEqual(mock.addedRequests.count, 14)
        XCTAssertEqual(mock.addedRequests.last?.content.body, studyL10n("其中有 %lld 条课程表达，试着凭记忆说出来。", 1))
        await manager.sync(preferences: dueOnly, reviews: noReviews, now: now, calendar: gregorianUtc)
        XCTAssertNil(manager.nextScheduledDate)
        XCTAssertEqual(mock.removedIdentifiers.last, StudyReminderManager.reminderIdentifiers)
        await manager.sync(preferences: daily, reviews: noReviews, now: now, calendar: gregorianUtc)
        XCTAssertEqual(mock.addedRequests.count, 15)
        XCTAssertEqual(mock.removedIdentifiers.last, Array(StudyReminderManager.reminderIdentifiers.dropFirst()))
        mock.status = .denied
        await manager.sync(preferences: dueOnly, reviews: reviews, now: now, calendar: gregorianUtc)
        XCTAssertNil(manager.nextScheduledDate)
        XCTAssertEqual(mock.removedIdentifiers.last, StudyReminderManager.reminderIdentifiers)
    }

    func testP1ContentDecodingAndRootFamilies() throws {
        let content = try StudyContent.load()
        XCTAssertGreaterThanOrEqual(content.phrases.count, 120)
        XCTAssertGreaterThanOrEqual(content.readings.filter { $0.category == "modern" }.count, 24)
        XCTAssertGreaterThanOrEqual(content.readings.filter { $0.category == "classic" }.count, 14)
        XCTAssertEqual(content.grammarAffixes.count, 10)
        XCTAssertEqual(content.grammarBinyanim.count, 6)
        XCTAssertEqual(content.minimalPairs.count, 26)
        XCTAssertEqual(content.learningPath.count, 8)

        let families = content.rootFamilies()
        XCTAssertGreaterThan(families.count, 50)
        XCTAssertTrue(families.contains { $0.words.count == 1 })
        XCTAssertEqual(Set(families.flatMap { $0.words.map(\.id) }),
                       Set(content.uniqueWords.filter { $0.root?.isEmpty == false }.map(\.id)))
        for family in families {
            XCTAssertEqual(content.words(withRoot: family.root).map(\.id), family.words.map(\.id))
        }

        let compound = try XCTUnwrap(content.words.first { $0.id == "shabat-shalom" })
        XCTAssertEqual(compound.rootKeys, ["ש-ב-ת", "ש-ל-ם"])
        XCTAssertTrue(content.words(withRoot: "ש-ב-ת").contains { $0.id == compound.id })
        XCTAssertTrue(content.words(withRoot: "שׁלמ").contains { $0.id == compound.id })
        XCTAssertTrue(content.words(withRoot: "ח-ב-ר").contains { $0.id == "machberet" })

        let wordIds = Set(content.words.map(\.id))
        for pair in content.minimalPairs {
            XCTAssertNotEqual(pair.firstWordId, pair.secondWordId)
            XCTAssertTrue(wordIds.contains(pair.firstWordId))
            XCTAssertTrue(wordIds.contains(pair.secondWordId))
        }

        let coveredLetters = Set(content.learningPath.flatMap(\.letterIds))
        XCTAssertEqual(coveredLetters.count, 22)
    }

    func testReadingNiqqudTransitionModes() {
        let sentence = StudyReading.Sentence(
            hebrew: "שָׁלוֹם, מַה שְׁלוֹמְךָ?",
            unpointed: "שלום, מה שלומך?",
            transliteration: "Shalom, ma shlomkha?",
            chinese: "你好，你最近怎么样？"
        )
        let reading = StudyReading(
            id: "test-reading",
            title: "测试阅读",
            category: "modern",
            source: nil,
            sentences: [sentence],
            glosses: ["שלומך": "你的近况"],
            question: StudyReading.Question(prompt: "问候", choices: ["A", "B"], correctIndex: 0)
        )

        XCTAssertEqual(reading.displayText(for: sentence, mode: .full), sentence.hebrew)
        XCTAssertEqual(reading.displayText(for: sentence, mode: .unpointed), sentence.unpointed)

        let assisted = reading.displayText(for: sentence, mode: .assisted)
        XCTAssertEqual(assisted, "שלום, מה שְׁלוֹמְךָ?")
        XCTAssertEqual(reading.inlineGlosses(in: assisted).count, 1)
    }

    func testManualThemeSurvivesLegacySystemOverrideAndLaterProgressSync() throws {
        let system = try JSONEncoder().encode("system")
        let oldCloud = [StudyProgress.appearanceKey: system]
        progress.applySyncedEntries(oldCloud, updatedAt: 100)
        XCTAssertEqual(progress.theme, .system)

        progress.theme = .rose
        let selectedAt = progress.localUpdatedAt
        XCTAssertEqual(StudyProgress(defaults: defaults).theme, .rose)

        let cloudWithNewerProgress = oldCloud.merging([
            "alef.favoriteWords.v1": try JSONEncoder().encode(["shalom"])
        ]) { _, incoming in incoming }
        let merged = StudySyncMerger.merge(local: progress.syncSnapshot(), remote: cloudWithNewerProgress,
                                           localUpdatedAt: selectedAt, remoteUpdatedAt: selectedAt + 1_000)
        progress.applySyncedEntries(merged, updatedAt: selectedAt + 1_000)
        XCTAssertEqual(progress.theme, .rose)
        XCTAssertEqual(progress.favorites, ["shalom"])

        let roseSnapshot = progress.syncSnapshot()
        progress.theme = .system
        let afterSystem = StudySyncMerger.merge(local: progress.syncSnapshot(), remote: roseSnapshot,
                                                localUpdatedAt: progress.localUpdatedAt, remoteUpdatedAt: selectedAt)
        progress.applySyncedEntries(afterSystem, updatedAt: progress.localUpdatedAt)
        XCTAssertEqual(progress.theme, .system)
    }

    func testOlderManualThemeMergesAsOneSelectionAndStillRestoresFromBackup() throws {
        let manual = [StudyProgress.themeKey: try JSONEncoder().encode(StudyTheme.violet)]
        let cloud = [StudyProgress.appearanceKey: try JSONEncoder().encode("system")]
        progress.applySyncedEntries(cloud, updatedAt: 10)

        let document = try progress.encodeSyncDocument(entries: manual, updatedAt: 20)
        let parsed = try progress.parseSyncDocument(document)
        XCTAssertNil(parsed.entries[StudyProgress.appearanceKey])
        let merged = StudySyncMerger.merge(local: parsed.entries, remote: cloud,
                                           localUpdatedAt: parsed.updatedAt, remoteUpdatedAt: 10)
        XCTAssertNil(merged[StudyProgress.appearanceKey])
        XCTAssertEqual(merged[StudyProgress.themeKey], manual[StudyProgress.themeKey])

        progress.applyBackup(try progress.previewBackup(document), mode: .restoreSnapshot)
        XCTAssertEqual(progress.theme, .violet)
        progress.undoBackup()
        XCTAssertEqual(progress.theme, .system)
    }

    @MainActor
    func testFolderSyncBidirectionalAndConflictMerge() async throws {
        let tempDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("alef-sync-test-\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: tempDir, withIntermediateDirectories: true)
        defer { try? FileManager.default.removeItem(at: tempDir) }

        let syncFile = tempDir.appendingPathComponent(StudyFolderSyncManager.syncFileName)
        let suiteSyncA = "com.xxm666.alef.tests.syncA.\(UUID().uuidString)"
        let suiteSyncB = "com.xxm666.alef.tests.syncB.\(UUID().uuidString)"
        let suiteProgB = "com.xxm666.alef.tests.progB.\(UUID().uuidString)"
        let defaultsSyncA = UserDefaults(suiteName: suiteSyncA)!
        let defaultsSyncB = UserDefaults(suiteName: suiteSyncB)!
        let defaultsProgB = UserDefaults(suiteName: suiteProgB)!
        defer {
            defaultsSyncA.removePersistentDomain(forName: suiteSyncA)
            defaultsSyncB.removePersistentDomain(forName: suiteSyncB)
            defaultsProgB.removePersistentDomain(forName: suiteProgB)
        }

        // Device A writes initial progress and configures folder
        let day1 = makeDate(year: 2026, month: 11, day: 10, hour: 10)
        progress.completeReview("shalom", grade: .good, date: day1)
        progress.toggleFavorite("shalom")
        let syncA = StudyFolderSyncManager(defaults: defaultsSyncA)
        await syncA.configureFolder(url: tempDir, progress: progress)

        XCTAssertTrue(syncA.isConfigured)
        XCTAssertTrue(FileManager.default.fileExists(atPath: syncFile.path))
        XCTAssertNotNil(progress.lastBackupAt)
        let initialData = try Data(contentsOf: syncFile)
        _ = try progress.parseSyncDocument(initialData)

        // Device B starts empty, connects to same folder, and automatically restores without bumping syncRevision
        let progressB = StudyProgress(defaults: defaultsProgB)
        let syncB = StudyFolderSyncManager(defaults: defaultsSyncB)
        await syncB.configureFolder(url: tempDir, progress: progressB)

        XCTAssertEqual(progressB.wordMastery["shalom"], .learning)
        XCTAssertEqual(progressB.favorites, ["shalom"])
        XCTAssertEqual(progressB.statistics.totalReviews, 1)
        XCTAssertEqual(progressB.syncRevision, 0)

        // Offline divergence on both devices
        let day2 = makeDate(year: 2026, month: 11, day: 11, hour: 9)
        progress.completeReview("todah", grade: .easy, date: day2)
        progress.toggleFavorite("todah")
        let revABeforeSync = progress.syncRevision

        progressB.completeReview("bayit", grade: .good, date: day2)
        progressB.completeLetterReview("bet", grade: .good, date: day2)
        progressB.toggleFavorite("bayit")
        let revBBeforeSync = progressB.syncRevision

        await syncA.sync(progress: progress, now: day2)
        await syncB.sync(progress: progressB, now: day2)
        await syncA.sync(progress: progress, now: day2)

        // Both devices converge with combined reviews, favorites, and no extra syncRevision loop
        XCTAssertEqual(progress.wordMastery["bayit"], .learning)
        XCTAssertEqual(progress.letterMastery["bet"], .learning)
        XCTAssertEqual(progressB.wordMastery["todah"], .learning)
        XCTAssertEqual(Set(progress.favorites), Set(["shalom", "todah", "bayit"]))
        XCTAssertEqual(Set(progressB.favorites), Set(["shalom", "todah", "bayit"]))
        XCTAssertEqual(progress.favorites, progressB.favorites)
        XCTAssertEqual(progress.statistics, progressB.statistics)
        XCTAssertEqual(progress.statistics.totalReviews, 4)
        XCTAssertEqual(progress.statistics.todayReviews, 3)
        XCTAssertEqual(progress.statistics.streakDays, 2)
        let stable = try Data(contentsOf: syncFile)
        await syncB.sync(progress: progressB, now: day2)
        await syncA.sync(progress: progress, now: day2)
        XCTAssertEqual(try Data(contentsOf: syncFile), stable)
        XCTAssertEqual(progress.syncRevision, revABeforeSync)
        XCTAssertEqual(progressB.syncRevision, revBBeforeSync)

        // Corrupt remote file fails gracefully and preserves local data
        try Data("{corrupt-json".utf8).write(to: syncFile, options: .atomic)
        await syncA.sync(progress: progress, now: day2)
        if case .failed = syncA.state {
            // Expected failure state
        } else {
            XCTFail("Expected .failed state on corrupt sync document, got \(syncA.state)")
        }
        XCTAssertEqual(progress.wordMastery["shalom"], .learning)
        XCTAssertEqual(progress.wordMastery["bayit"], .learning)
    }

    @MainActor
    func testFolderSyncKeepsLatestReviewAndFavoriteRemoval() async throws {
        let storage = MockStudySyncFolderStorage()
        let manager = StudyFolderSyncManager(defaults: defaults, storage: storage)
        let folder = FileManager.default.temporaryDirectory
        let firstDay = makeDate(year: 2026, month: 11, day: 10)
        let secondDay = makeDate(year: 2026, month: 11, day: 11)

        progress.completeReview("shalom", grade: .easy, date: firstDay)
        progress.completeLetterReview("alef", grade: .easy, date: firstDay)
        progress.toggleFavorite("shalom")
        progress.write(["greeting"], for: "alef.native.phraseFavorites.v1")
        await manager.configureFolder(url: folder, progress: progress)
        let oldCloudData = try XCTUnwrap(storage.data)
        let oldCloud = try progress.parseSyncDocument(oldCloudData)
        var legacyCloud = oldCloud.entries
        legacyCloud.removeValue(forKey: StudySyncMerger.itemVersionsKey)
        storage.data = try progress.encodeSyncDocument(entries: legacyCloud, updatedAt: oldCloud.updatedAt)
        let oldDue = try XCTUnwrap(progress.schedule["shalom"]?.nextReviewAt)

        progress.completeReview("shalom", grade: .again, date: secondDay)
        progress.completeLetterReview("alef", grade: .again, date: secondDay)
        progress.toggleFavorite("shalom")
        progress.write([String](), for: "alef.native.phraseFavorites.v1")
        let expectedSchedule = try XCTUnwrap(progress.schedule["shalom"])
        XCTAssertLessThan(expectedSchedule.nextReviewAt, oldDue)

        let reloaded = StudyProgress(defaults: defaults)
        await manager.sync(progress: reloaded)
        XCTAssertEqual(reloaded.schedule["shalom"], expectedSchedule)
        XCTAssertEqual(reloaded.wordMastery["shalom"], .learning)
        XCTAssertEqual(reloaded.letterSchedule["alef"]?.intervalDays, 1)
        XCTAssertEqual(reloaded.letterMastery["alef"], .learning)
        XCTAssertTrue(reloaded.favorites.isEmpty)
        XCTAssertEqual(reloaded.read("alef.native.phraseFavorites.v1", default: [String]()), [])
        let cloud = try reloaded.parseSyncDocument(XCTUnwrap(storage.data))
        XCTAssertTrue(StudySyncMerger.canonicalEqual(cloud.entries, reloaded.syncSnapshot()))

        reloaded.toggleFavorite("shalom")
        await manager.sync(progress: reloaded)
        let readded = try reloaded.parseSyncDocument(XCTUnwrap(storage.data))
        XCTAssertEqual(reloaded.favorites, ["shalom"])
        XCTAssertTrue(StudySyncMerger.canonicalEqual(readded.entries, reloaded.syncSnapshot()))
    }

    @MainActor
    func testFolderSyncRetriesWhenProgressChangesDuringCloudWrite() async throws {
        let storage = MockStudySyncFolderStorage()
        let manager = StudyFolderSyncManager(defaults: defaults, storage: storage)
        let remote = StudyProgress(defaults: UserDefaults(suiteName: suiteName + ".remote")!)
        defer { UserDefaults(suiteName: suiteName + ".remote")?.removePersistentDomain(forName: suiteName + ".remote") }
        remote.completeReview("bayit", grade: .good)
        storage.data = try remote.encodeSyncDocument(entries: remote.syncSnapshot(), updatedAt: remote.localUpdatedAt)
        progress.completeReview("shalom", grade: .good)

        storage.onNextWrite = { [progress = self.progress!] in
            progress.completeReview("shalom", grade: .again)
            progress.completeReview("todah", grade: .easy)
        }
        await manager.configureFolder(url: FileManager.default.temporaryDirectory, progress: progress)

        XCTAssertEqual(storage.writeCount, 2)
        XCTAssertEqual(progress.wordMastery["bayit"], .learning)
        XCTAssertEqual(progress.wordMastery["shalom"], .learning)
        XCTAssertEqual(progress.wordMastery["todah"], .learning)
        let cloud = try progress.parseSyncDocument(XCTUnwrap(storage.data))
        XCTAssertTrue(StudySyncMerger.canonicalEqual(cloud.entries, progress.syncSnapshot()))
    }

    @MainActor
    func testFolderSyncRetriesWhenAnotherDeviceWritesAfterRead() async throws {
        let storage = MockStudySyncFolderStorage()
        let manager = StudyFolderSyncManager(defaults: defaults, storage: storage)
        let remoteSuite = suiteName + ".competing"
        let remoteDefaults = try XCTUnwrap(UserDefaults(suiteName: remoteSuite))
        defer { remoteDefaults.removePersistentDomain(forName: remoteSuite) }
        let remote = StudyProgress(defaults: remoteDefaults)
        progress.completeReview("shalom", grade: .good)
        remote.completeReview("bayit", grade: .good)
        let created = try remote.encodeSyncDocument(entries: remote.syncSnapshot(), updatedAt: remote.localUpdatedAt)

        // Both devices see no file. The competing device creates it before this write.
        storage.onNextWrite = { storage.data = created }
        await manager.configureFolder(url: FileManager.default.temporaryDirectory, progress: progress)
        XCTAssertEqual(storage.writeCount, 2)
        XCTAssertNotNil(progress.schedule["bayit"])

        // Both devices now update an existing file.
        let cloud = try progress.parseSyncDocument(XCTUnwrap(storage.data))
        remote.applySyncedEntries(cloud.entries, updatedAt: cloud.updatedAt)
        remote.completeReview("todah", grade: .good)
        progress.completeLetterReview("alef", grade: .good)
        let replaced = try remote.encodeSyncDocument(entries: remote.syncSnapshot(), updatedAt: remote.localUpdatedAt)
        storage.onNextWrite = { storage.data = replaced }
        await manager.sync(progress: progress)

        XCTAssertEqual(storage.writeCount, 4)
        let final = try progress.parseSyncDocument(XCTUnwrap(storage.data))
        XCTAssertTrue(StudySyncMerger.canonicalEqual(final.entries, progress.syncSnapshot()))
        XCTAssertEqual(Set(progress.schedule.keys), Set(["shalom", "bayit", "todah"]))
        XCTAssertNotNil(progress.letterSchedule["alef"])
    }

    func testCrossDaySyncKeepsStartedGroupsFirstAndDoesNotReviveCompletedWork() throws {
        let key = DailyVocabularyPlan.storageKey
        let group = DailyVocabularyGroup(wordIds: ["a", "b", "c", "d", "e"], studied: 3)
        let yesterday = DailyVocabularyPlan(day: "2026-11-09", groups: [group])
        let today = DailyVocabularyPlan(day: "2026-11-10", groups: [
            DailyVocabularyGroup(wordIds: ["f", "g"]), DailyVocabularyGroup(wordIds: ["h", "i"])
        ])
        func merge(_ a: DailyVocabularyPlan, _ b: DailyVocabularyPlan) throws -> DailyVocabularyPlan {
            let merged = StudySyncMerger.merge(local: [key: try JSONEncoder().encode(a)],
                remote: [key: try JSONEncoder().encode(b)], localUpdatedAt: 10, remoteUpdatedAt: 10)
            return try JSONDecoder().decode(DailyVocabularyPlan.self, from: XCTUnwrap(merged[key]))
        }
        let result = try merge(today, yesterday)
        XCTAssertTrue(result.isValid)
        XCTAssertEqual(result.groups, [group, today.groups[0]])
        XCTAssertEqual(try merge(yesterday, today), result)
        XCTAssertEqual(try merge(result, yesterday), result)
        var completed = yesterday
        completed.groups[0].studied = group.wordIds.count
        completed.groups[0].answers = group.wordIds.map { DailySpellingAnswer(input: $0, correct: true) }
        let rolled = completed.plan(for: makeDate(year: 2026, month: 11, day: 10),
                                    words: [], mastery: [:], schedule: [:])
        XCTAssertTrue(try merge(rolled, yesterday).groups.isEmpty)
        let continued = yesterday.plan(for: makeDate(year: 2026, month: 11, day: 10),
                                       words: [], mastery: [:], schedule: [:])
        XCTAssertTrue(try merge(continued, rolled).groups.isEmpty)
        XCTAssertTrue(try merge(continued, completed).groups.isEmpty)
        var retry = yesterday
        retry.groups[0].practiceRound = 1
        XCTAssertEqual(try merge(rolled, retry).groups, retry.groups)
        let overlap = DailyVocabularyPlan(day: today.day, groups: [
            DailyVocabularyGroup(wordIds: ["a"], studied: 1, answers: [.init(input: "a", correct: true)])
        ])
        let partial = try merge(overlap, yesterday)
        XCTAssertTrue(partial.isValid)
        XCTAssertEqual(partial.groups.last?.wordIds, ["b", "c", "d", "e"])
        XCTAssertEqual(partial.groups.last?.studied, 2)
        XCTAssertEqual(try merge(partial, yesterday), partial)
    }

    func testPartialDailyGroupKeepsChoiceAndSpellingProgress() throws {
        let ids = ["a", "b", "c"]
        var choices = DailyVocabularyChoices(wordCount: 3)
        choices.answered = 4
        choices.selectedWordID = "wrong"
        let original = DailyVocabularyGroup(wordIds: ids, studied: 3, choices: choices)
        let current = try XCTUnwrap(original.choiceWordID)
        let kept = ids.indices.filter { $0 != choices.wordOrder[1][0] }
        let partial = try XCTUnwrap(original.keeping(kept))
        XCTAssertTrue(DailyVocabularyPlan(day: "2026-11-10", groups: [partial]).isValid)
        XCTAssertEqual(partial.choiceWordID, current)
        XCTAssertEqual(partial.choices?.answered, 2)
        XCTAssertEqual(partial.choices?.selectedWordID, "wrong")
        let spelling = DailyVocabularyGroup(wordIds: ids, studied: 3,
            answers: [.init(input: "a", correct: true), .init(input: "wrong", correct: false)], feedbackPending: true)
        let retained = try XCTUnwrap(spelling.keeping([1, 2]))
        XCTAssertTrue(retained.feedbackPending)
        XCTAssertEqual(retained.answers.map(\.input), ["wrong"])
        XCTAssertFalse(try XCTUnwrap(spelling.keeping([0, 2])).feedbackPending)
    }

    func testRepeatedSyncComparesOverlappingWordsAfterGroupsSplit() throws {
        let key = DailyVocabularyPlan.storageKey
        let older = DailyVocabularyPlan(day: "2026-11-09", groups: [
            DailyVocabularyGroup(wordIds: ["a", "b", "c"], studied: 3,
                                 answers: [.init(input: "a", correct: true)])
        ])
        let newer = DailyVocabularyPlan(day: "2026-11-10", groups: [
            DailyVocabularyGroup(wordIds: ["d", "e", "f", "c"], studied: 2),
            DailyVocabularyGroup(wordIds: ["a", "g", "h", "b"], studied: 4,
                                 answers: ["a", "g", "h"].map { .init(input: $0, correct: true) })
        ])
        func merge(_ a: DailyVocabularyPlan, _ b: DailyVocabularyPlan) throws -> DailyVocabularyPlan {
            let merged = StudySyncMerger.merge(local: [key: try JSONEncoder().encode(a)],
                remote: [key: try JSONEncoder().encode(b)], localUpdatedAt: 20, remoteUpdatedAt: 10)
            return try JSONDecoder().decode(DailyVocabularyPlan.self, from: XCTUnwrap(merged[key]))
        }
        let result = try merge(newer, older)
        XCTAssertTrue(result.isValid)
        let carried = try XCTUnwrap(result.groups.first { $0.wordIds.contains("c") })
        XCTAssertEqual(carried.wordIds, ["c"])
        XCTAssertEqual(carried.studied, 1)
        XCTAssertEqual(carried.choices?.answered, 3)
        XCTAssertNil(carried.choiceStage)
        XCTAssertEqual(try merge(result, newer), result)
        XCTAssertEqual(try merge(result, older), result)
    }

    func testSyncedEntriesNotifyObserversOnceWithoutBumpingLocalRevision() throws {
        let content = try StudyContent.load()
        let lesson = try XCTUnwrap(content.loadCourseStage(code: "B2")?.allLessons.first)
        let suite = "alef.remote.\(UUID())"
        let otherDefaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { otherDefaults.removePersistentDomain(forName: suite) }
        let other = StudyProgress(defaults: otherDefaults)
        other.setCourseEvaluation(.hinted, for: lesson)
        other.togglePinnedWordPack("cat_news")
        other.write(["phrase-a"], for: "alef.native.phraseFavorites.v1")
        let local = try XCTUnwrap(progress)
        let revision = local.syncRevision
        let signals = (0..<5).map { XCTestExpectation(description: "Changed key \($0)") }
        withObservationTracking { _ = local.expressionSchedule } onChange: { signals[0].fulfill() }
        withObservationTracking { _ = local.courseEvaluations } onChange: { signals[1].fulfill() }
        withObservationTracking { _ = local.pinnedWordPackIds } onChange: { signals[2].fulfill() }
        withObservationTracking { _ = content.reminderReviews(in: local) } onChange: { signals[3].fulfill() }
        withObservationTracking {
            let _: [String] = local.read("alef.native.phraseFavorites.v1", default: [])
        } onChange: { signals[4].fulfill() }
        let snapshot = other.syncSnapshot()
        local.applySyncedEntries(snapshot, updatedAt: other.localUpdatedAt)
        XCTAssertEqual(XCTWaiter.wait(for: signals, timeout: 0.1), .completed)
        let repeated = XCTestExpectation(description: "No second invalidation")
        repeated.isInverted = true
        withObservationTracking { _ = local.expressionSchedule } onChange: { repeated.fulfill() }
        local.applySyncedEntries(snapshot, updatedAt: other.localUpdatedAt)
        other.toggleFavorite("shalom")
        let remote = try other.encodeSyncDocument(entries: other.syncSnapshot(), updatedAt: other.localUpdatedAt)
        let prepared = try StudySyncMerger.prepare(local: local.syncSnapshot(), localTime: local.localUpdatedAt,
                                                   remoteData: remote, redirects: [:], now: .now)
        XCTAssertTrue(prepared.localChanged)
        local.applySyncedEntries(prepared.entries, updatedAt: prepared.updatedAt)
        XCTAssertEqual(local.favorites, ["shalom"])
        XCTAssertEqual(XCTWaiter.wait(for: [repeated], timeout: 0.01), .completed)
        XCTAssertEqual(local.syncRevision, revision)
    }

    func testDailySyncKeepsBothDevicesStartedGroupsAndUsesOnlySelectedPackForNewGroups() throws {
        let encoder = JSONEncoder()
        let planKey = DailyVocabularyPlan.storageKey
        let packKey = StudyProgress.dailyVocabularyPackKey
        let completed = DailyVocabularyGroup(wordIds: ["a"], studied: 1,
                                             answers: [DailySpellingAnswer(input: "א", correct: true)])
        let learning = DailyVocabularyGroup(wordIds: ["b", "c"], studied: 1)
        let planA = DailyVocabularyPlan(day: "2026-11-10", groups: [completed, DailyVocabularyGroup(wordIds: ["old-pack"])])
        let planB = DailyVocabularyPlan(day: planA.day, groups: [learning, DailyVocabularyGroup(wordIds: ["new-pack"])])
        var a = [planKey: try encoder.encode(planA), packKey: try encoder.encode("pack_top1000")]
        var b = [planKey: try encoder.encode(planB), packKey: try encoder.encode("cat_daily")]
        StudySyncMerger.stampChanges(from: [:], to: &a, at: 1_000)
        StudySyncMerger.stampChanges(from: [:], to: &b, at: 2_000)

        // An unrelated update on A makes its document newer than B's selection.
        let merged = StudySyncMerger.merge(local: a, remote: b, localUpdatedAt: 3_000, remoteUpdatedAt: 2_000)
        let reversed = StudySyncMerger.merge(local: b, remote: a, localUpdatedAt: 2_000, remoteUpdatedAt: 3_000)
        XCTAssertTrue(StudySyncMerger.canonicalEqual(merged, reversed))
        XCTAssertEqual(try JSONDecoder().decode(String.self, from: XCTUnwrap(merged[packKey])), "cat_daily")
        let plan = try JSONDecoder().decode(DailyVocabularyPlan.self, from: XCTUnwrap(merged[planKey]))
        XCTAssertTrue(plan.isValid)
        XCTAssertEqual(plan.groups.filter(\.hasStarted), [completed, learning])
        XCTAssertEqual(plan.groups.filter { !$0.hasStarted }.map(\.id), ["new-pack"])
    }

    func testLegacyWordPacksStillResolveAndFilterResetKeepsTheActivePack() throws {
        let content = try StudyContent.load()
        XCTAssertNil(content.wordPacks(in: progress).first { $0.id == "pack_top2000" })
        var preferences = WordPreferences()
        preferences.frequencyTier = "top2000"
        preferences.activeFilter = "favorites"
        preferences.initialLetter = "א"
        preferences.resetFilters()
        XCTAssertEqual(preferences.activePackId, "pack_top2000")
        XCTAssertEqual(preferences.scope, "all")
        XCTAssertEqual(preferences.initialLetter, "all")
        progress.write(preferences, for: "alef.wordsState.v1")
        XCTAssertTrue(progress.pinnedWordPackIds.contains("pack_top2000"))

        progress.write(["pack_top2000", "pack_common"], for: StudyProgress.pinnedWordPacksKey)
        progress.write("pack_common", for: StudyProgress.dailyVocabularyPackKey)
        XCTAssertEqual(Set(content.wordPacks(in: progress).filter { $0.id == "pack_top2000" || $0.id == "pack_common" }.map(\.id)),
                       Set(["pack_top2000", "pack_common"]))
        let ranked = content.words.filter { ($0.frequencyRank ?? Int.max) <= 2_000 }
        XCTAssertEqual(content.words(inPack: "pack_top2000", includingEquivalentEntries: true).map(\.id), ranked.map(\.id))
        let uniqueRanked = content.words(inPack: "pack_top2000").map(\.studyID)
        XCTAssertEqual(Set(uniqueRanked), Set(ranked.map(\.studyID)))
        XCTAssertEqual(uniqueRanked.count, Set(uniqueRanked).count)
        XCTAssertEqual(Set(content.dailyVocabularyWords(in: progress).map(\.id)),
                       Set(content.words.filter { $0.frequency == .common }.map(\.studyID)))
        preferences.selectedPackId = "cat_health"
        preferences.resetFilters()
        XCTAssertEqual(preferences.activePackId, "cat_health")

        let revision = progress.syncRevision
        let replacement = content.dailyVocabularyWords(in: progress, packId: "cat_health")
        progress.setDailyVocabularyPack("cat_health", words: replacement)
        XCTAssertEqual(progress.syncRevision, revision + 1)
        XCTAssertEqual(progress.dailyVocabularyPackId, "cat_health")
        XCTAssertFalse(progress.dailyVocabulary.groups.isEmpty)
        let eligible = Set(replacement.map(\.id))
        XCTAssertTrue(progress.dailyVocabulary.groups.flatMap(\.wordIds).allSatisfy(eligible.contains))
    }

    private func makeDate(year: Int, month: Int, day: Int, hour: Int = 12, minute: Int = 0) -> Date {
        gregorianUtc.date(from: DateComponents(year: year, month: month, day: day, hour: hour, minute: minute))!
    }

    func testDailyVocabularyRefreshesUnstartedGroupWhenExternallyMastered() throws {
        let words = (1...12).map { makeWord(id: "w\($0)", hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        progress.prepareDailyVocabulary(words: words, date: today)

        let initial = progress.dailyVocabulary
        XCTAssertEqual(initial.groups.count, 2)
        XCTAssertEqual(initial.groups[0].wordIds, ["w1", "w2", "w3", "w4", "w5"])

        // Externally master w1 before starting today's plan -> unstarted group refreshes cleanly
        progress.setWord("w1", mastery: .mastered, date: today)
        let refreshed = progress.dailyVocabularyPlan(words: words, date: today)
        XCTAssertFalse(refreshed.groups.flatMap(\.wordIds).contains("w1"))
        XCTAssertEqual(refreshed.groups.count, 2)
        XCTAssertTrue(refreshed.isValid)
    }

    func testIntroductoryDailyVocabularyOpensFirstGroupAndPersistsPack() throws {
        let content = try StudyContent.load()
        let date = makeDate(year: 2026, month: 11, day: 1)
        let words = content.introductoryDailyVocabularyWords(in: progress, at: date)
        XCTAssertFalse(words.isEmpty)
        XCTAssertTrue(words.allSatisfy { $0.difficulty == .beginner })
        XCTAssertFalse(progress.hasDailyVocabularyPackPreference)
        XCTAssertTrue(progress.dailyVocabulary.groups.isEmpty)

        let group = try XCTUnwrap(content.startIntroductoryDailyVocabulary(in: progress, at: date))
        XCTAssertEqual(group.wordIds, words.prefix(DailyVocabularyPlan.groupSize).map(\.id))
        XCTAssertEqual(progress.dailyVocabulary.nextGroup?.id, group.id)

        let reopened = StudyProgress(defaults: defaults)
        XCTAssertEqual(reopened.dailyVocabularyPackId, StudyWordPack.beginnerID)
        XCTAssertEqual(reopened.dailyVocabulary.nextGroup?.wordIds, group.wordIds)
        XCTAssertNil(content.startIntroductoryDailyVocabulary(in: reopened, at: date))
        XCTAssertEqual(reopened.dailyVocabulary.nextGroup?.id, group.id)
    }

    func testIntroductoryDailyVocabularyRespectsCustomPackAndExplicitClear() throws {
        let content = try StudyContent.load()
        let date = makeDate(year: 2026, month: 11, day: 1)
        let words = content.dailyVocabularyWords(in: progress, packId: "cat_greetings", at: date)
        progress.setDailyVocabularyPack("cat_greetings", words: words, date: date)
        let selectedPlan = progress.dailyVocabulary
        XCTAssertNil(content.startIntroductoryDailyVocabulary(in: progress, at: date))
        XCTAssertEqual(progress.dailyVocabularyPackId, "cat_greetings")
        XCTAssertEqual(progress.dailyVocabulary, selectedPlan)

        progress.setDailyVocabularyPack(nil, words: [], date: date)
        let reopened = StudyProgress(defaults: defaults)
        XCTAssertTrue(reopened.hasDailyVocabularyPackPreference)
        XCTAssertNil(reopened.dailyVocabularyPackId)
        XCTAssertNil(content.startIntroductoryDailyVocabulary(in: reopened, at: date))
    }

    func testIntroductoryDailyVocabularySkipsAnExhaustedPack() throws {
        let content = try StudyContent.load()
        let date = makeDate(year: 2026, month: 11, day: 1)
        let beginnerWords = content.introductoryDailyVocabularyWords(in: progress, at: date)
        progress.write(Dictionary(uniqueKeysWithValues: beginnerWords.map { ($0.id, Mastery.mastered) }),
                       for: "alef.wordMastery.v1")

        XCTAssertNil(content.startIntroductoryDailyVocabulary(in: progress, at: date))
        XCTAssertFalse(progress.hasDailyVocabularyPackPreference)
        XCTAssertTrue(progress.dailyVocabulary.groups.isEmpty)
    }

    func testDailyVocabularyUsesBeginnerFirstThenFrequencyWithinSelectedPack() throws {
        let content = try StudyContent.load()
        let date = makeDate(year: 2026, month: 11, day: 1)
        XCTAssertTrue(content.dailyVocabularyWords(in: progress, at: date).isEmpty)
        let words = content.dailyVocabularyWords(in: progress, packId: "cat_greetings", at: date)
        let beginners = words.filter { $0.difficulty == .beginner }
        let remaining = words.filter { $0.difficulty != .beginner }
        let tiers = [beginners] + WordFrequency.allCases.map { frequency in
            remaining.filter { $0.frequency == frequency }
        }
        XCTAssertEqual(words.map(\.id), tiers.flatMap { $0.map(\.id) })
        XCTAssertTrue(beginners.prefix(DailyVocabularyPlan.groupSize).allSatisfy { $0.frequency == .common })

        let scheduled = ReviewSchedule(nextReviewAt: 0, intervalDays: 1, strength: 0)
        var schedule: [String: ReviewSchedule] = [:]
        for (index, tier) in tiers.enumerated() {
            let plan = progress.dailyVocabularyPlan(words: words, date: date)
            let firstGroup = try XCTUnwrap(plan.nextGroup)
            let remainingWords = tiers.dropFirst(index).flatMap { $0 }
            XCTAssertEqual(firstGroup.wordIds, remainingWords.prefix(DailyVocabularyPlan.groupSize).map(\.id))
            for word in tier { schedule[word.id] = scheduled }
            progress.write(schedule, for: "alef.wordSrs.v1")
        }
        XCTAssertNil(progress.dailyVocabularyPlan(words: words, date: date).nextGroup)
    }

    func testDailyVocabularyUpgradeReselectsOnlyUnstartedGroupsAndKeepsExtraGroupCount() throws {
        let content = try StudyContent.load()
        let date = makeDate(year: 2026, month: 11, day: 1)
        let words = content.dailyVocabularyWords(in: progress, packId: "cat_greetings", at: date)
        let advanced = words.filter { $0.difficulty == .advanced }
        XCTAssertGreaterThanOrEqual(advanced.count, 4)
        let started = DailyVocabularyGroup(wordIds: advanced.prefix(2).map(\.id), studied: 1)
        let old = DailyVocabularyPlan(day: DailyVocabularyPlan.dayKey(for: date), groups: [
            started,
            DailyVocabularyGroup(wordIds: [advanced[2].id]),
            DailyVocabularyGroup(wordIds: [advanced[3].id]),
        ])

        let updated = old.plan(for: date, words: words, mastery: [:], schedule: [:])
        XCTAssertEqual(updated.groups.count, 3)
        XCTAssertEqual(updated.groups.first, started)
        XCTAssertEqual(updated.groups[1].wordIds, words.prefix(DailyVocabularyPlan.groupSize).map(\.id))
        XCTAssertTrue(updated.isValid)
        XCTAssertEqual(updated.plan(for: date, words: Array(words.reversed()), mastery: [:], schedule: [:]), updated)
    }

    func testPreA1CourseLoadsAndRecordsEvaluations() throws {
        let content = try StudyContent.load()
        XCTAssertEqual(content.courseCatalog.map(\.code), StudyProgress.courseStageOrder)
        let stage = try XCTUnwrap(content.loadCourseStage(code: "Pre-A1"))
        XCTAssertEqual(stage.code, "Pre-A1")
        XCTAssertEqual(stage.units.count, 8)
        XCTAssertEqual(stage.allLessons.count, 24)
        XCTAssertEqual(stage.surprises.count, 3)
        XCTAssertEqual(stage.capstoneCards.count, 2)
        XCTAssertTrue(StudyWordPack.catalog.contains { $0.id == StudyWordPack.courseStarterID && $0.kind == .course && $0.group == .courses })
        XCTAssertTrue(StudyWordPack.catalog.contains { $0.id == StudyWordPack.courseIntermediateID && $0.kind == .course && $0.group == .courses })
        XCTAssertTrue(StudyWordPack.catalog.contains { $0.id == StudyWordPack.courseAdvancedID && $0.kind == .course && $0.group == .courses })

        let featuredPack = try XCTUnwrap(content.wordPack(id: StudyWordPack.featuredCollectionID))
        let corePack = try XCTUnwrap(content.wordPack(id: StudyWordPack.coreCollectionID))
        XCTAssertEqual(featuredPack.subcategories.count, 5)
        XCTAssertEqual(corePack.subcategories.count, 11)
        XCTAssertFalse(content.words(inPack: StudyWordPack.featuredCollectionID).isEmpty)
        XCTAssertFalse(content.words(inPack: StudyWordPack.coreCollectionID).isEmpty)
        XCTAssertTrue(content.words(inPack: StudyWordPack.featuredCollectionID).allSatisfy { StudyWordPack.featuredCategorySet.contains($0.category) })
        XCTAssertTrue(content.words(inPack: StudyWordPack.coreCollectionID).allSatisfy { StudyWordPack.coreCategorySet.contains($0.category) })

        let first = try XCTUnwrap(stage.allLessons.first)
        XCTAssertEqual(progress.completedLessonCount(in: stage), 0)
        XCTAssertEqual(progress.totalCompletedCourseLessons(in: content.courseCatalog), 0)
        XCTAssertEqual(progress.nextRecommendedLesson(in: stage)?.lesson.id, first.id)

        let date = makeDate(year: 2026, month: 11, day: 29)
        progress.setCourseEvaluation(.independent, for: first, date: date)
        XCTAssertEqual(progress.courseEvaluation(for: first.id), .independent)
        XCTAssertEqual(progress.completedLessonCount(in: stage), 1)
        XCTAssertEqual(progress.totalCompletedCourseLessons(in: content.courseCatalog), 1)
        XCTAssertEqual(progress.nextRecommendedLesson(in: stage)?.lesson.id, stage.allLessons[1].id)
        XCTAssertNotNil(progress.schedule["shalom"])

        // Course entry stays open by default.
        XCTAssertTrue(progress.isCourseStageUnlocked("Pre-A1", in: content.courseCatalog))
        XCTAssertTrue(progress.isCourseStageUnlocked("A1", in: content.courseCatalog))
        XCTAssertTrue(progress.isCourseStageUnlocked("A2", in: content.courseCatalog))

        // Sequential lock and skip exams still work when the lock is enabled.
        XCTAssertTrue(progress.isCourseStageUnlocked("Pre-A1", in: content.courseCatalog, enforcingLock: true))
        XCTAssertFalse(progress.isCourseStageUnlocked("A1", in: content.courseCatalog, enforcingLock: true))
        progress.unlockCourseStageByExam("A1")
        XCTAssertTrue(progress.isCourseStageUnlocked("A1", in: content.courseCatalog, enforcingLock: true))
        XCTAssertFalse(progress.isCourseStageUnlocked("A2", in: content.courseCatalog, enforcingLock: true))

        // Lazy-loaded A1 and A2 with full units, lessons, and dual materials
        let a1 = try XCTUnwrap(content.loadCourseStage(code: "A1"))
        let a2 = try XCTUnwrap(content.loadCourseStage(code: "A2"))
        XCTAssertEqual(a1.units.count, 12)
        XCTAssertEqual(a1.allLessons.count, 49)
        XCTAssertEqual(a2.units.count, 12)
        XCTAssertEqual(a2.allLessons.count, 48)
        XCTAssertNotNil(a2.units.first?.materialA)
        XCTAssertNotNil(a2.units.first?.materialB)
        XCTAssertNotNil(a2.allLessons.first?.variantDialogue)
    }

    func testAdvancedCoursesLoadThroughTheirCoursePacks() throws {
        let content = try StudyContent.load()
        let intermediate = try XCTUnwrap(StudyWordPack.catalog.first { $0.id == StudyWordPack.courseIntermediateID })
        let advanced = try XCTUnwrap(StudyWordPack.catalog.first { $0.id == StudyWordPack.courseAdvancedID })
        XCTAssertEqual(content.courseSummaries(forPack: intermediate).map(\.code), ["A2", "B1"])
        XCTAssertEqual(content.courseSummaries(forPack: advanced).map(\.code), ["B2", "C1", "C2"])

        for (code, unitCount, lessonCount, sceneCount) in [("B1", 10, 40, 3), ("B2", 10, 40, 5), ("C1", 9, 36, 5), ("C2", 9, 36, 5)] {
            let stage = try XCTUnwrap(content.loadCourseStage(code: code))
            XCTAssertEqual(stage.units.count, unitCount)
            XCTAssertEqual(stage.allLessons.count, lessonCount)
            for lesson in stage.allLessons {
                XCTAssertFalse(lesson.dialogue.isEmpty)
                XCTAssertFalse(lesson.variantDialogue?.isEmpty ?? true)
                XCTAssertFalse(lesson.thirdDialogue?.isEmpty ?? true)
                XCTAssertEqual(lesson.additionalDialogues?.count ?? 0, sceneCount - 3)
                XCTAssertEqual(lesson.dialoguePractice?.count, sceneCount)
            }
            XCTAssertTrue(stage.capstonePractice?.contains { $0.concealed == true } == true)
            XCTAssertEqual(content.courseSummary(forCode: code)?.lessonIds, stage.allLessons.map(\.id))
            let first = try XCTUnwrap(stage.allLessons.first)
            XCTAssertEqual(progress.nextRecommendedLesson(in: stage)?.lesson.id, first.id)
            progress.setCourseEvaluation(.independent, for: first, date: makeDate(year: 2026, month: 11, day: 29))
            XCTAssertEqual(progress.nextRecommendedLesson(in: stage)?.lesson.id, stage.allLessons[1].id)
        }

        let c2 = try XCTUnwrap(content.loadCourseStage(code: "C2"))
        XCTAssertEqual(c2.allLessons.first?.listening?.paragraphs, ["הקדמתם."])
    }

    func testCourseRatingEditsDoNotRecordAnotherWordReview() throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.loadCourseStage(code: "Pre-A1"))
        let lesson = try XCTUnwrap(stage.allLessons.first)
        let first = makeDate(year: 2026, month: 11, day: 29)
        let later = makeDate(year: 2026, month: 11, day: 30)
        let linkedWords = Set(lesson.activeVocab.compactMap(\.wordId))
        let reviewCount = linkedWords.count + Set(lesson.activeVocab.compactMap(\.expressionID)).count
        XCTAssertTrue(linkedWords.contains("shalom"))

        let initialReviewCount = progress.statistics.totalReviews
        progress.setCourseEvaluation(.independent, for: lesson, date: first)
        let schedule = progress.schedule
        let statistics = progress.statistics
        let mistakes = progress.wordMistakes
        XCTAssertEqual(statistics.totalReviews, initialReviewCount + reviewCount)
        XCTAssertNotNil(schedule["shalom"])

        progress.setCourseEvaluation(.independent, for: lesson, date: later)
        XCTAssertEqual(progress.courseEvaluation(for: lesson.id), .independent)
        XCTAssertEqual(progress.schedule, schedule)
        XCTAssertEqual(progress.statistics, statistics)

        progress.setCourseEvaluation(.repractice, for: lesson, date: later)
        XCTAssertEqual(progress.courseEvaluation(for: lesson.id), .repractice)
        XCTAssertEqual(progress.schedule, schedule)
        XCTAssertEqual(progress.statistics, statistics)
        XCTAssertEqual(progress.wordMistakes, mistakes)

        progress.setCourseEvaluation(.repractice, for: lesson, recordsNewAttempt: true, date: later)
        XCTAssertEqual(progress.courseEvaluation(for: lesson.id), .repractice)
        XCTAssertNotEqual(progress.schedule["shalom"], schedule["shalom"])
        XCTAssertEqual(progress.statistics.totalReviews, statistics.totalReviews + reviewCount)

        let retrySchedule = progress.schedule
        let retryStatistics = progress.statistics
        progress.setCourseEvaluation(.repractice, for: lesson, date: later)
        XCTAssertEqual(progress.schedule, retrySchedule)
        XCTAssertEqual(progress.statistics, retryStatistics)
    }

    func testDailyVocabularyInitialSpellingSetsLearningAndCrossGroupCombo() throws {
        let words = (1...10).map { makeWord(id: "w\($0)", hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: words, date: today)

        // Complete group 0 (5/5 correct)
        for _ in 0..<5 {
            XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        }
        finishDailyVocabularyChoices(on: today)
        for i in 0..<5 {
            let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
            XCTAssertEqual(progress.answerDailyVocabulary(group, day: day, word: words[i], input: "שלום", date: today)?.correct, true)
            XCTAssertEqual(progress.wordMastery[words[i].id], .learning)
            XCTAssertEqual(progress.wordProficiency(words[i].id, at: today), 18)
        }

        // Start group 1 and answer word 5 correctly -> cross-group combo reaches 6
        for _ in 0..<5 {
            XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        }
        finishDailyVocabularyChoices(on: today)
        let group1 = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertEqual(progress.answerDailyVocabulary(group1, day: day, word: words[5], input: "שלום", date: today)?.correct, true)
        XCTAssertEqual(progress.dailyVocabulary.answerCombo, 6)
        XCTAssertEqual(progress.achievementProgress.bestAnswerCombo, 6)
    }

    func testWordSpellingCanonicalUnicodeNormalization() {
        // Reordered Dagesh (\u{05BC}) + Kamatz (\u{05B8}) should still match
        let canonical = "ב\u{05BC}\u{05B8}"
        let reordered = "ב\u{05B8}\u{05BC}"
        let word = makeWord(id: "ba", hebrew: canonical, unpointed: "ב")
        XCTAssertTrue(word.acceptsSpelling(canonical))
        XCTAssertTrue(word.acceptsSpelling(reordered))
    }

    func testMemoryProficiencyIncreasesDecaysOverTimeAndDropsOnMistake() throws {
        let day0 = makeDate(year: 2026, month: 11, day: 1)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 0)
        XCTAssertEqual(progress.letterProficiency("alef", at: day0), 0)

        // Consecutive good reviews accelerate: +18 -> +25 -> +32 -> +38 (capped at 100)
        progress.completeReview("shalom", grade: .good, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 18)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)
        progress.completeReview("shalom", grade: .good, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 43)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)
        progress.completeReview("shalom", grade: .good, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 75)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)
        progress.completeReview("shalom", grade: .good, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 100)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .mastered)
        XCTAssertEqual(progress.quizWeight(forWord: "shalom", at: day0), 1)
        XCTAssertEqual(progress.quizWeight(forWord: "unseen", at: day0), 10)

        // Even at 100%, long idle period causes proficiency to decay below 80% and mastery drops back to .learning
        let longLater = try XCTUnwrap(gregorianUtc.date(byAdding: .day, value: 60, to: day0))
        let decayed = progress.wordProficiency("shalom", at: longLater)
        XCTAssertLessThan(decayed, 80)
        XCTAssertGreaterThanOrEqual(decayed, 10)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: longLater), .learning)

        // A spelling/review mistake drops proficiency further and resets acceleration
        progress.completeLetterReview("alef", grade: .easy, date: day0)
        progress.completeLetterReview("alef", grade: .easy, date: day0)
        let beforeMistake = progress.letterProficiency("alef", at: day0)
        XCTAssertEqual(beforeMistake, 57)
        progress.completeLetterReview("alef", grade: .again, date: day0)
        XCTAssertEqual(progress.letterProficiency("alef", at: day0), 32)
    }

    func testDailyVocabularyPeekedAnswerDoesNotBoostProficiencyOrCombo() throws {
        let words = (1...2).map { makeWord(id: "p\($0)", hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: words, date: today)
        for _ in words {
            XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        }
        finishDailyVocabularyChoices(on: today)

        // First word answered independently -> proficiency +18, combo 1
        let g0 = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertEqual(progress.answerDailyVocabulary(g0, day: day, word: words[0], input: "שלום", date: today)?.correct, true)
        XCTAssertEqual(progress.wordProficiency(words[0].id, at: today), 18)
        XCTAssertEqual(progress.dailyVocabulary.answerCombo, 1)

        // Second word answered after peeking -> group advances, but proficiency stays 0 and combo resets
        let g1 = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertTrue(progress.markDailyVocabularySpellingPeeked(g1, day: day))
        let reopened = StudyProgress(defaults: defaults)
        let pending = try XCTUnwrap(reopened.dailyVocabulary.nextGroup)
        let peekedAns = reopened.answerDailyVocabulary(pending, day: day, word: words[1], input: "שלום", date: today)
        XCTAssertEqual(peekedAns?.correct, true)
        XCTAssertEqual(peekedAns?.wasPeeked, true)
        XCTAssertEqual(reopened.wordProficiency(words[1].id, at: today), 0)
        XCTAssertEqual(reopened.dailyVocabulary.answerCombo, 0)
        XCTAssertNil(reopened.dailyVocabulary.groups[0].spellingPeeked)
        XCTAssertTrue(reopened.dailyVocabulary.groups[0].isComplete)
    }

    func testDailyVocabularyComboFollowsSubmissionOrderAndMidnightCarriesUnfinishedGroup() throws {
        let words = ["first", "second", "extra"].map { makeWord(id: $0, hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        let first = DailyVocabularyGroup(wordIds: ["first", "second"], studied: 2)
        let extra = DailyVocabularyGroup(wordIds: ["extra"], studied: 1)
        progress.write(DailyVocabularyPlan(day: day, groups: [first, extra]), for: DailyVocabularyPlan.storageKey)
        XCTAssertEqual(progress.answerDailyVocabulary(extra, day: day, word: words[2], input: "א", date: today)?.correct, false)
        XCTAssertEqual(progress.answerDailyVocabulary(first, day: day, word: words[0], input: "שלום", date: today)?.correct, true)
        XCTAssertEqual(progress.dailyVocabulary.answerCombo, 1)
        XCTAssertTrue(progress.advanceDailyVocabulary(progress.dailyVocabulary.groups[1], day: day))

        let tomorrow = today.addingTimeInterval(86_400)
        let tomorrowKey = DailyVocabularyPlan.dayKey(for: tomorrow)
        let pending = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        progress.prepareDailyVocabulary(words: words, date: tomorrow)
        XCTAssertEqual(progress.dailyVocabulary.nextGroup, pending)
        XCTAssertEqual(progress.dailyVocabulary.answerCombo, 0)
        XCTAssertNil(progress.answerDailyVocabulary(pending, day: day, word: words[1], input: "שלום", date: tomorrow))
        XCTAssertEqual(progress.answerDailyVocabulary(pending, day: tomorrowKey, word: words[1], input: "שלום", date: tomorrow)?.correct, true)
        XCTAssertEqual(progress.dailyVocabulary.completedCount, 1)
    }

    func testDailyVocabularyReplayPreservesReviewScheduleAndLowPracticeMissDoesNotBoost() throws {
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        let word = makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום")
        let learning = DailyVocabularyGroup(wordIds: [word.id])
        progress.write(DailyVocabularyPlan(day: day, groups: [learning]), for: DailyVocabularyPlan.storageKey)
        XCTAssertTrue(progress.advanceDailyVocabulary(learning, day: day))
        let choice = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertTrue(progress.answerDailyVocabularyChoice(choice, day: day, selectedWordID: word.id, date: today))
        progress.recordWordPractice(word.id, correct: false, date: today)
        XCTAssertEqual(progress.wordProficiency(word.id, at: today), 4)
        finishDailyVocabularyChoices(on: today)
        let spelling = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertEqual(progress.answerDailyVocabulary(spelling, day: day, word: word, input: "שלום", date: today)?.correct, true)
        let scheduled = try XCTUnwrap(progress.schedule[word.id])
        XCTAssertEqual(scheduled.strength, 22)
        XCTAssertEqual(scheduled.intervalDays, 3)

        XCTAssertTrue(progress.restartDailyVocabularyGroup(progress.dailyVocabulary.groups[0], day: day))
        XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        finishDailyVocabularyChoices(on: today)
        let replay = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
        XCTAssertEqual(progress.answerDailyVocabulary(replay, day: day, word: word, input: "שלום", date: today)?.correct, true)
        XCTAssertEqual(progress.wordProficiency(word.id, at: today), 26)
        XCTAssertEqual(progress.schedule[word.id]?.reviewDate, scheduled.reviewDate)
        XCTAssertEqual(progress.schedule[word.id]?.repetitions, scheduled.repetitions)
    }

    func testDailyVocabularyAddGroupRestartGroupAndImmediateLimitUpdate() throws {
        let words = (1...20).map { makeWord(id: "e\($0)", hebrew: "שָׁלוֹם", unpointed: "שלום") }
        let today = makeDate(year: 2026, month: 11, day: 1)
        let day = DailyVocabularyPlan.dayKey(for: today)
        progress.prepareDailyVocabulary(words: words, date: today)
        XCTAssertEqual(progress.dailyVocabulary.groups.count, 2)

        // Start group 0, then increase limit from 2 -> 3: takes effect immediately!
        XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        progress.setDailyVocabularyLimit(3, words: words, date: today)
        XCTAssertEqual(progress.dailyVocabulary.groupsPerDay, 3)
        XCTAssertEqual(progress.dailyVocabulary.groups.count, 3)
        XCTAssertTrue(progress.dailyVocabulary.isValid)

        // Add an extra 4th group beyond the default 3-group limit
        let extra = try XCTUnwrap(progress.addDailyVocabularyGroup(words: words, date: today))
        XCTAssertEqual(extra.wordIds.count, 5)
        XCTAssertEqual(progress.dailyVocabulary.groups.count, 4)
        XCTAssertTrue(progress.dailyVocabulary.isValid)

        // Complete group 0 and restart it for repeated practice
        for _ in 0..<4 {
            XCTAssertTrue(progress.advanceDailyVocabulary(try XCTUnwrap(progress.dailyVocabulary.nextGroup), day: day))
        }
        finishDailyVocabularyChoices(on: today)
        for i in 0..<5 {
            let group = try XCTUnwrap(progress.dailyVocabulary.nextGroup)
            XCTAssertEqual(progress.answerDailyVocabulary(group, day: day, word: words[i], input: "שלום", date: today)?.correct, true)
        }
        let completedGroup = progress.dailyVocabulary.groups[0]
        XCTAssertTrue(completedGroup.isComplete)
        XCTAssertTrue(progress.restartDailyVocabularyGroup(completedGroup, day: day))
        XCTAssertFalse(progress.dailyVocabulary.groups[0].isComplete)
        XCTAssertEqual(progress.dailyVocabulary.groups[0].studied, 0)
        XCTAssertNil(progress.dailyVocabulary.groups[0].choices)
        XCTAssertEqual(progress.dailyVocabulary.groups[0].roundCount, 1)
        XCTAssertTrue(progress.dailyVocabulary.groups[0].hasStarted)
        XCTAssertEqual(progress.dailyVocabulary.groups[0].wordIds, completedGroup.wordIds)
        XCTAssertTrue(progress.dailyVocabulary.isValid)

        // Syncing against an older remote snapshot with the completed round must NOT revert the restart
        var olderRemote = progress.dailyVocabulary
        olderRemote.groups[0] = completedGroup
        let localData = try JSONEncoder().encode(progress.dailyVocabulary)
        let remoteData = try JSONEncoder().encode(olderRemote)
        let merged = StudySyncMerger.merge(
            local: [DailyVocabularyPlan.storageKey: localData],
            remote: [DailyVocabularyPlan.storageKey: remoteData],
            localUpdatedAt: 2_000,
            remoteUpdatedAt: 1_000
        )
        let decodedMerged = try JSONDecoder().decode(DailyVocabularyPlan.self, from: XCTUnwrap(merged[DailyVocabularyPlan.storageKey]))
        XCTAssertFalse(decodedMerged.groups[0].isComplete)
        XCTAssertEqual(decodedMerged.groups[0].roundCount, 1)
    }

    func testSpellingComparisonErrorPositions() {
        let word = makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום")

        let exact = word.spellingComparison(for: "שלום")
        XCTAssertTrue(exact.isExactMatch)
        XCTAssertEqual(exact.summary, "")
        XCTAssertTrue(exact.tokens.allSatisfy { $0.kind == .match })

        let finalForm = word.spellingComparison(for: "שלומ")
        XCTAssertFalse(finalForm.isExactMatch)
        XCTAssertEqual(finalForm.tokens.map(\.kind), [.match, .match, .match, .wrong])
        XCTAssertTrue(finalForm.tokens[3].isFinalFormMismatch)
        XCTAssertEqual(finalForm.summary, "第 4 位注意词尾形（从右往左数）")

        let missing = word.spellingComparison(for: "שלם")
        XCTAssertEqual(missing.tokens.map(\.kind), [.match, .match, .missing, .match])
        XCTAssertEqual(missing.summary, "第 3 位缺少字母（从右往左数）")

        let extra = word.spellingComparison(for: "שלוום")
        XCTAssertEqual(extra.tokens.map(\.kind), [.match, .match, .extra, .match, .match])
        XCTAssertEqual(extra.summary, "第 3 位多写了字母（从右往左数）")

        let wrongTwo = word.spellingComparison(for: "סלון")
        XCTAssertEqual(wrongTwo.tokens.map(\.kind), [.wrong, .match, .match, .wrong])
        XCTAssertEqual(wrongTwo.summary, "第 1、4 位有误（从右往左数）")
    }

    @MainActor
    func testManualMasteryToggleWhenRawAndEffectiveDiverge() throws {
        let suite = "alef.tests.masteryDiverge.\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { defaults.removePersistentDomain(forName: suite) }

        let progress = StudyProgress(defaults: defaults)
        let day0 = makeDate(year: 2026, month: 1, day: 1, hour: 10)
        let day120 = makeDate(year: 2026, month: 5, day: 1, hour: 10)

        // Case 1: Raw mastery is .mastered, but schedule decays over time so effective mastery becomes .learning.
        progress.setLetter("alef", mastery: .mastered, date: day0)
        XCTAssertEqual(progress.effectiveLetterMastery("alef", at: day0), .mastered)
        XCTAssertEqual(progress.effectiveLetterMastery("alef", at: day120), .learning)

        // Clicking "标记已记住" at day120 must restore proficiency to 100 and effective mastery to .mastered.
        progress.setLetter("alef", mastery: .mastered, date: day120)
        XCTAssertEqual(progress.letterProficiency("alef", at: day120), 100)
        XCTAssertEqual(progress.effectiveLetterMastery("alef", at: day120), .mastered)

        // Case 2: Raw mastery is .learning, but schedule strength >= 80 makes effective mastery .mastered.
        progress.write(["shalom": Mastery.learning], for: "alef.wordMastery.v1")
        let highSchedule = ReviewSchedule(
            nextReviewAt: Int64(day0.addingTimeInterval(30 * 86_400).timeIntervalSince1970 * 1_000),
            intervalDays: 30,
            easeFactor: 2.5,
            repetitions: 3,
            lapses: 0,
            lastReview: nil,
            strength: 90,
            updatedAt: day0
        )
        progress.write(["shalom": highSchedule], for: "alef.wordSrs.v1")
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .mastered)

        // Clicking "已记住" to unmark must drop proficiency <= 65 and effective mastery to .learning.
        progress.setWord("shalom", mastery: .learning, date: day0)
        XCTAssertLessThanOrEqual(progress.wordProficiency("shalom", at: day0), 65)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)
    }

    @MainActor
    func testRecordPracticeUpdatesProficiencyWithoutInflatingIntervals() throws {
        let suite = "alef.tests.recordPractice.\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { defaults.removePersistentDomain(forName: suite) }

        let progress = StudyProgress(defaults: defaults)
        let day0 = makeDate(year: 2026, month: 2, day: 1, hour: 10)

        // Brand-new word grows 0 -> 25 -> 40 -> 55 -> 70 -> 85 (mastered) without inflating intervalDays.
        progress.recordWordPractice("shalom", correct: true, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 25)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)
        let initialReviewAt = progress.schedule["shalom"]?.nextReviewAt
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 1)

        for _ in 0..<4 {
            progress.recordWordPractice("shalom", correct: true, date: day0)
        }
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 85)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .mastered)
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 1)
        XCTAssertEqual(progress.schedule["shalom"]?.nextReviewAt, initialReviewAt)

        // Wrong practice reduces proficiency gently without dropping below 10.
        progress.recordWordPractice("shalom", correct: false, date: day0)
        XCTAssertEqual(progress.wordProficiency("shalom", at: day0), 70)
        XCTAssertEqual(progress.effectiveWordMastery("shalom", at: day0), .learning)

        let later = day0.addingTimeInterval(2 * 86_400)
        let proficiencyBeforePractice = progress.wordProficiency("shalom", at: later)
        progress.recordWordPractice("shalom", correct: true, date: later)
        let latest = try XCTUnwrap(progress.schedule["shalom"])
        XCTAssertEqual(latest.proficiencyReferenceDate, later)
        XCTAssertEqual(latest.proficiency(at: later), proficiencyBeforePractice + 15)
        XCTAssertEqual(latest.nextReviewAt, initialReviewAt)

        // Same for letters.
        progress.recordLetterPractice("alef", correct: true, date: day0)
        XCTAssertEqual(progress.letterProficiency("alef", at: day0), 25)
        progress.recordLetterPractice("alef", correct: false, date: day0)
        XCTAssertEqual(progress.letterProficiency("alef", at: day0), 10)
    }

    private func finishDailyVocabularyChoices(on date: Date) {
        let day = DailyVocabularyPlan.dayKey(for: date)
        while let group = progress.dailyVocabulary.nextGroup, group.choiceStage != nil {
            guard progress.answerDailyVocabularyChoice(group, day: day, selectedWordID: "distractor", date: date),
                  let pending = progress.dailyVocabulary.nextGroup,
                  progress.advanceDailyVocabulary(pending, day: day) else {
                XCTFail("Could not advance daily vocabulary choice")
                return
            }
        }
    }

    @MainActor
    func testCourseProgressSyncAndBackupMergeWithoutOverwriting() async throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.loadCourseStage(code: "Pre-A1"))
        let lessons = stage.allLessons
        let firstLesson = try XCTUnwrap(lessons.first)
        let secondLesson = try XCTUnwrap(lessons.dropFirst().first)

        let suiteB = "com.xxm666.alef.tests.courseSyncB.\(UUID().uuidString)"
        let defaultsB = UserDefaults(suiteName: suiteB)!
        defer { defaultsB.removePersistentDomain(forName: suiteB) }
        let progressB = StudyProgress(defaults: defaultsB)

        let storage = MockStudySyncFolderStorage()
        let syncA = StudyFolderSyncManager(defaults: defaults, storage: storage)
        let syncB = StudyFolderSyncManager(defaults: defaultsB, storage: storage)
        let folder = FileManager.default.temporaryDirectory

        let day1 = makeDate(year: 2026, month: 11, day: 10, hour: 10)
        progress.setCourseEvaluation(.independent, for: firstLesson, date: day1)
        progress.unlockCourseStageByExam("A2")
        await syncA.configureFolder(url: folder, progress: progress)
        await syncB.configureFolder(url: folder, progress: progressB)

        XCTAssertEqual(progressB.courseEvaluation(for: firstLesson.id), .independent)
        XCTAssertTrue(progressB.manuallyUnlockedCourseStages.contains("A2"))

        // Offline divergence: Device A completes lesson 2 & unlocks B1; Device B downgrades lesson 1 to .repractice
        let day2 = makeDate(year: 2026, month: 11, day: 11, hour: 10)
        progress.setCourseEvaluation(.hinted, for: secondLesson, date: day2)
        progress.unlockCourseStageByExam("B1")
        progressB.setCourseEvaluation(.repractice, for: firstLesson, date: day2.addingTimeInterval(60))

        await syncA.sync(progress: progress, now: day2)
        await syncB.sync(progress: progressB, now: day2.addingTimeInterval(60))
        await syncA.sync(progress: progress, now: day2.addingTimeInterval(120))

        XCTAssertEqual(progress.courseEvaluation(for: firstLesson.id), .repractice)
        XCTAssertEqual(progress.courseEvaluation(for: secondLesson.id), .hinted)
        XCTAssertEqual(progressB.courseEvaluation(for: firstLesson.id), .repractice)
        XCTAssertEqual(progressB.courseEvaluation(for: secondLesson.id), .hinted)
        XCTAssertEqual(progress.manuallyUnlockedCourseStages, progressB.manuallyUnlockedCourseStages)
        XCTAssertTrue(progress.manuallyUnlockedCourseStages.contains("B1"))

        let cloud = try progress.parseSyncDocument(XCTUnwrap(storage.data))
        XCTAssertTrue(StudySyncMerger.canonicalEqual(cloud.entries, progress.syncSnapshot()))

        // Manual backup in .keepCurrent mode preserves local lesson evaluations while importing missing ones
        let suiteC = "com.xxm666.alef.tests.courseBackupC.\(UUID().uuidString)"
        let defaultsC = UserDefaults(suiteName: suiteC)!
        defer { defaultsC.removePersistentDomain(forName: suiteC) }
        let progressC = StudyProgress(defaults: defaultsC)
        progressC.setCourseEvaluation(.independent, for: firstLesson, date: day1)
        let exported = try progress.exportBackup()
        let preview = try progressC.previewBackup(exported)
        progressC.applyBackup(preview, mode: .keepCurrent)
        XCTAssertEqual(progressC.courseEvaluation(for: firstLesson.id), .independent)
        XCTAssertEqual(progressC.courseEvaluation(for: secondLesson.id), .hinted)
        XCTAssertTrue(progressC.manuallyUnlockedCourseStages.contains("B1"))
    }

    func testMergedStatisticsRespectGapsAndOfflineStudyDays() throws {
        let old = try JSONDecoder().decode(StudyStatistics.self, from: Data(
            #"{"streakDays":7,"lastActiveDate":"2026-11-01","todayReviews":1,"totalReviews":10}"#.utf8))
        var a = old
        var b = old
        let day1 = makeDate(year: 2026, month: 11, day: 10)
        let day2 = makeDate(year: 2026, month: 11, day: 11)
        let day3 = makeDate(year: 2026, month: 11, day: 12)
        a.record(on: day1, installation: "a")
        a.record(on: day3, installation: "a")
        XCTAssertEqual(old.merged(with: a).streakDays, 1)
        b.record(on: day2, installation: "b")
        b.record(on: day3, installation: "b")
        let merged = a.merged(with: b)
        XCTAssertEqual(merged.streakDays, 3)
        XCTAssertEqual(merged.totalReviews, 14)
        XCTAssertEqual(merged.todayReviews, 2)
        XCTAssertEqual(merged, b.merged(with: a))
        XCTAssertEqual(merged, merged.merged(with: a))
        var legacyCopy = try XCTUnwrap(JSONSerialization.jsonObject(with: JSONEncoder().encode(merged)) as? [String: Any])
        legacyCopy.removeValue(forKey: "history")
        let roundTrip = try JSONDecoder().decode(StudyStatistics.self, from: JSONSerialization.data(withJSONObject: legacyCopy))
        XCTAssertEqual(merged.merged(with: roundTrip), merged)
    }

    func testCourseHintsSurviveDialogueChangesUntilNextAttempt() {
        var attempt = CourseLessonAttempt()
        XCTAssertEqual(attempt.evaluation, .independent)
        attempt.revealHint(at: 1)
        XCTAssertTrue(attempt.revealedHints.contains(1))
        attempt.resetDialogue()
        XCTAssertTrue(attempt.revealedHints.isEmpty)
        XCTAssertEqual(attempt.evaluation, .hinted)
        attempt.selectedEvaluation = .independent
        XCTAssertEqual(attempt.evaluation, .independent)
        attempt.selectedEvaluation = .hinted
        attempt = CourseLessonAttempt(isRepeat: true)
        XCTAssertEqual(attempt.evaluation, .independent)
    }

    func testBackupRestoreAndUndoRefreshLocalizedStrings() throws {
        let store = StudyLocalizationStore.shared
        let original = store.currentLanguage
        defer { store.setLanguage(original) }
        progress.appLanguage = .en
        let backup = try progress.previewBackup(progress.exportBackup())
        progress.appLanguage = .zhHans
        progress.applyBackup(backup, mode: .restoreSnapshot)
        XCTAssertEqual(store.currentLanguage, .en)
        XCTAssertTrue(progress.undoBackup())
        XCTAssertEqual(store.currentLanguage, .zhHans)
    }

    func testExpressionIndexMatchesUnlinkedCourseItemsInBothLanguages() throws {
        let chinese = try StudyContent.load(localeCode: "zh-Hans")
        let english = try StudyContent.load(localeCode: "en")
        XCTAssertEqual(english.localeCode, "en")
        XCTAssertEqual(chinese.expressionPromptsByID.keys, english.expressionPromptsByID.keys)
        for content in [chinese, english] {
            var ids = Set<String>()
            for summary in content.courseCatalog {
                let stage = try XCTUnwrap(content.loadCourseStage(code: summary.code))
                for lesson in stage.allLessons {
                    for (index, item) in lesson.activeVocab.enumerated() {
                        if item.wordId != nil || item.practiceOnly == true {
                            XCTAssertNil(item.expressionID)
                            continue
                        }
                        let id = try XCTUnwrap(item.expressionID)
                        ids.insert(id)
                        let card = try XCTUnwrap(content.expressionPromptsByID[id]?.first { $0.lessonID == lesson.id })
                        XCTAssertEqual(card.lessonID, lesson.id)
                        XCTAssertEqual(card.index, index)
                        XCTAssertEqual(card.item, item)
                    }
                }
            }
            XCTAssertFalse(ids.isEmpty)
            XCTAssertEqual(ids, Set(content.expressionPromptsByID.keys))
        }
    }

    func testRepeatedIntroductoryExpressionUsesOneScheduleAndAnAttemptedLesson() throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.loadCourseStage(code: "A1"))
        let first = try XCTUnwrap(stage.allLessons.first { $0.id == "a1-21" })
        let second = try XCTUnwrap(stage.allLessons.first { $0.id == "a1-22" })
        let id = try XCTUnwrap(first.activeVocab.first { $0.unpointed == "מגירה" }?.expressionID)
        XCTAssertTrue(second.activeVocab.contains { $0.expressionID == id })
        let start = makeDate(year: 2026, month: 11, day: 1)
        progress.setCourseEvaluation(.independent, for: second, date: start)
        XCTAssertEqual(content.reviewExpression(id, in: progress)?.lessonID, second.id)
        let schedule = try XCTUnwrap(progress.expressionSchedule[id])
        progress.setCourseEvaluation(.independent, for: first, date: start.addingTimeInterval(60))
        XCTAssertEqual(progress.expressionSchedule[id], schedule)
        XCTAssertEqual(content.scheduledExpressions(in: progress).filter { $0.0.id == id }.count, 1)
    }

    func testFreeCoursePromptsReuseWordSchedulesAndStayInTheirLesson() throws {
        let full = try StudyContent.load()
        let free = full.edition(hasFullAccess: false)
        let stage = try XCTUnwrap(full.loadCourseStage(code: "Pre-A1"))
        let lesson = try XCTUnwrap(stage.allLessons.first { $0.id == "pre-a1-18" })
        let syllables = try XCTUnwrap(stage.allLessons.first { $0.id == "pre-a1-06" })
        XCTAssertTrue(syllables.activeVocab.allSatisfy { $0.practiceOnly == true })
        let start = makeDate(year: 2026, month: 11, day: 1)
        progress.setCourseEvaluation(.independent, for: syllables, date: start)
        XCTAssertTrue(progress.expressionSchedule.isEmpty)
        XCTAssertTrue(progress.schedule.isEmpty)
        XCTAssertNil(free.word(for: "shulchan"))
        XCTAssertNil(free.reviewExpression("word|shulchan", in: progress))
        progress.setCourseEvaluation(.independent, for: lesson, date: start)
        let word = try XCTUnwrap(progress.schedule["shulchan"])
        let due = word.reviewDate
        let freeReview = StudyReviewOverview(content: free, progress: progress, at: due)
        let fullReview = StudyReviewOverview(content: full, progress: progress, at: due)
        XCTAssertEqual(freeReview.dueCount, 2)
        XCTAssertEqual(freeReview.dueCount, fullReview.dueCount)
        XCTAssertEqual(freeReview.expressions.count, 2)
        XCTAssertEqual(fullReview.words.map(\.id), ["shulchan"])
        XCTAssertEqual(free.reminderReviews(in: progress).counts(dueAt: due).expressions, 2)
        let card = try XCTUnwrap(freeReview.expressions.first { $0.item.wordId == "shulchan" })
        XCTAssertEqual(card.lessonID, lesson.id)
        XCTAssertTrue(progress.submitDueReview(card.reviewID, kind: card.reviewKind, expected: word, grade: .good, date: due))
        XCTAssertEqual(StudyReviewOverview(content: full, progress: progress, at: due).dueCount, 1)
        XCTAssertEqual(StudyReviewOverview(content: free, progress: progress, at: due).dueCount, 1)
        XCTAssertNil(progress.expressionSchedule[card.id])

        // A restored, unknown expression ID cannot create a second word review.
        var restored = progress.expressionSchedule
        restored[card.id] = word
        progress.write(restored, for: StudyProgress.expressionScheduleKey)
        XCTAssertEqual(StudyReviewOverview(content: free, progress: progress, at: due).dueCount, 1)
        XCTAssertEqual(free.reminderReviews(in: progress).counts(dueAt: due).expressions, 1)
    }

    func testExpressionReviewsResumeAndRestoreWithoutRepeatingCompletedCards() throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.loadCourseStage(code: "B2"))
        let lesson = try XCTUnwrap(stage.allLessons.first {
            $0.activeVocab.count > 1 && $0.activeVocab.allSatisfy { $0.expressionID != nil }
        })
        let start = makeDate(year: 2026, month: 11, day: 1)
        progress.setCourseEvaluation(.hinted, for: lesson, date: start)
        let initial = progress.expressionSchedule
        XCTAssertEqual(initial.count, lesson.activeVocab.count)
        XCTAssertTrue(progress.schedule.isEmpty)
        let count = progress.statistics.totalReviews
        progress.setCourseEvaluation(.independent, for: lesson, recordsNewAttempt: true,
                                     date: start.addingTimeInterval(60))
        XCTAssertEqual(progress.expressionSchedule, initial)
        XCTAssertEqual(progress.statistics.totalReviews, count)
        XCTAssertNil(StudyReviewOverview.startBatch(content: content, progress: progress, at: start))

        let due = try XCTUnwrap(initial.values.map(\.reviewDate).max())
        let batch = try XCTUnwrap(StudyReviewOverview.startBatch(content: content, progress: progress, at: due))
        XCTAssertEqual(batch.kind, .expressions)
        let id = try XCTUnwrap(batch.itemIDs.first)
        let backup = try progress.previewBackup(progress.exportBackup())
        let before = progress.syncSnapshot()
        progress.completeExpressionReview(id, grade: .good, date: due)
        progress.completeExpressionReview(id, grade: .good, date: due)
        XCTAssertEqual(progress.statistics.totalReviews, count + 1)
        let after = progress.syncSnapshot()
        let merged = StudySyncMerger.merge(local: before, remote: after, localUpdatedAt: 1, remoteUpdatedAt: 2)
        XCTAssertTrue(StudySyncMerger.canonicalEqual(merged, after))
        let reopened = StudyProgress(defaults: defaults)
        let overview = StudyReviewOverview(content: content, progress: reopened, at: due)
        XCTAssertEqual(overview.savedBatch?.itemIDs, Array(batch.itemIDs.dropFirst()))
        XCTAssertEqual(content.reminderReviews(in: reopened).counts(dueAt: due).expressions, initial.count - 1)
        reopened.applyBackup(backup, mode: .restoreSnapshot)
        XCTAssertEqual(reopened.expressionSchedule, initial)
        XCTAssertTrue(reopened.undoBackup())
        XCTAssertEqual(reopened.expressionSchedule, progress.expressionSchedule)
    }

    func testPracticeUpdatesOnlyChangedReviewVersions() throws {
        func versions() throws -> [String: Int64] {
            let data = try XCTUnwrap(progress.syncSnapshot()[StudySyncMerger.itemVersionsKey])
            let decoded = try JSONDecoder().decode([String: [String: Int64]].self, from: data)
            return try XCTUnwrap(decoded["alef.wordSrs.v1"])
        }
        let start = makeDate(year: 2026, month: 11, day: 1)
        progress.recordWordPractice("shalom", correct: true, date: start)
        progress.recordWordPractice("toda", correct: true, date: start)
        let before = try versions()
        XCTAssertNotNil(before["toda"])
        progress.recordWordPractice("shalom", correct: false, date: start.addingTimeInterval(60))
        let after = try versions()
        XCTAssertEqual(before["toda"], after["toda"])
        XCTAssertGreaterThan(try XCTUnwrap(after["shalom"]), try XCTUnwrap(before["shalom"]))
        let reopened = StudyProgress(defaults: defaults)
        XCTAssertEqual(reopened.schedule, progress.schedule)
        XCTAssertEqual(reopened.wordMastery, progress.wordMastery)
    }

    func testCourseEarlyExposureDoesNotAdvanceFormalReview() throws {
        let content = try StudyContent.load()
        let stage = try XCTUnwrap(content.loadCourseStage(code: "Pre-A1"))
        let lesson = try XCTUnwrap(stage.allLessons.first)
        let start = makeDate(year: 2026, month: 11, day: 1)
        progress.setCourseEvaluation(.independent, for: lesson, date: start)
        let first = try XCTUnwrap(progress.schedule["shalom"])
        let count = progress.statistics.totalReviews
        for grade in [CourseLessonEvaluation.hinted, .independent, .independent, .independent] {
            progress.setCourseEvaluation(grade, for: lesson, recordsNewAttempt: true,
                                         date: start.addingTimeInterval(300))
        }
        let early = try XCTUnwrap(progress.schedule["shalom"])
        XCTAssertEqual(early.nextReviewAt, first.nextReviewAt)
        XCTAssertEqual(early.lastReview, first.lastReview)
        XCTAssertEqual(early.repetitions, first.repetitions)
        XCTAssertGreaterThan(early.strength ?? 0, first.strength ?? 0)
        XCTAssertEqual(progress.statistics.totalReviews, count)
        progress.setCourseEvaluation(.independent, for: lesson, recordsNewAttempt: true, date: first.reviewDate)
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 7)
        progress.setCourseEvaluation(.repractice, for: lesson, recordsNewAttempt: true,
                                     date: first.reviewDate.addingTimeInterval(60))
        XCTAssertEqual(progress.schedule["shalom"]?.intervalDays, 1)
    }

    func testFlashcardEarlyRatingRefreshesProficiencyWithoutInflatingInterval() {
        let day1 = makeDate(year: 2026, month: 11, day: 1, hour: 9)
        let sameMorning = day1.addingTimeInterval(300)
        let dueDay = makeDate(year: 2026, month: 11, day: 4, hour: 10)

        // Initial rating schedules 3-day interval
        progress.rateFlashcardLetter("alef", grade: .good, date: day1)
        let initial = progress.letterSchedule["alef"]
        XCTAssertEqual(initial?.intervalDays, 3)

        // Non-due repeat ratings in the same session do not multiply SM-2 interval to 7 -> 18 -> 45 days
        for _ in 0..<4 {
            progress.rateFlashcardLetter("alef", grade: .easy, date: sameMorning)
        }
        XCTAssertEqual(progress.letterSchedule["alef"]?.intervalDays, 3)
        XCTAssertGreaterThan(progress.letterProficiency("alef", at: sameMorning), initial?.proficiency(at: day1) ?? 0)

        // Once actually due, rating advances the SM-2 interval normally
        progress.rateFlashcardLetter("alef", grade: .good, date: dueDay)
        XCTAssertEqual(progress.letterSchedule["alef"]?.intervalDays, 7)

        // Non-due .again still resets interval to 1 day when forgotten
        progress.rateFlashcardLetter("alef", grade: .again, date: dueDay.addingTimeInterval(60))
        XCTAssertEqual(progress.letterSchedule["alef"]?.intervalDays, 1)
    }

    @MainActor
    func testRecorderSessionInvalidationClearsAudioPlaybackSessionOwnership() async {
        let scope = UUID()
        let audio = StudyAudio(recordings: ["first": "audio/correct.wav"])
        defer { audio.stop() }

        audio.speak("first", rate: 1, bundledOnly: true, scope: scope)
        _ = await audio.waitForPronunciationToFinish(scope: scope)
        XCTAssertTrue(audio.hasActivePlaybackSession)

        StudyAudio.invalidateSharedSession()
        XCTAssertFalse(audio.hasActivePlaybackSession)
    }

    func testSpellingNormalizationAcceptsAsciiPunctuationAndValidPartialMarks() {
        let shalom = makeWord(id: "shalom", hebrew: "שָׁלוֹם", unpointed: "שלום")
        XCTAssertTrue(shalom.acceptsSpelling("שׁלום"))
        XCTAssertTrue(shalom.acceptsSpelling("שָׁלום"))
        XCTAssertFalse(shalom.acceptsSpelling("שׂלום"))
        XCTAssertFalse(shalom.acceptsSpelling("שֻׁלום"))

        let chips = makeWord(id: "chips", hebrew: "צִ׳יפְּס", unpointed: "צ׳יפס")
        XCTAssertTrue(chips.acceptsSpelling("צ'יפס"))
        XCTAssertTrue(chips.acceptsSpelling("צ’יפס"))
        XCTAssertTrue(chips.acceptsSpelling("צ׳יפס"))

        let compound = makeWord(id: "al-lo", hebrew: "עַל־לֹא", unpointed: "על־לא")
        XCTAssertTrue(compound.acceptsSpelling("על-לא"))
        XCTAssertTrue(compound.acceptsSpelling("על־לא"))
    }

    func testIndexedContentLookupsAndSavedLocaleCode() throws {
        let content = try StudyContent.load()
        XCTAssertEqual(content.word(for: "kol-all")?.hebrewUnpointed, "כל")
        XCTAssertEqual(content.word(for: "kol")?.hebrewUnpointed, "קול")
        XCTAssertEqual(content.uniqueWords.map(\.id), StudyContent.uniqueVocabulary(content.words).map(\.id))
        XCTAssertEqual(content.phrasesByID.count, content.phrases.count)

        let free = content.edition(hasFullAccess: false)
        XCTAssertEqual(free.uniqueWords.map(\.id), StudyContent.uniqueVocabulary(free.words).map(\.id))

        progress.appLanguage = .en
        XCTAssertEqual(StudyProgress.savedLocaleCode(in: defaults), "en")
        progress.appLanguage = .zhHans
        XCTAssertEqual(StudyProgress.savedLocaleCode(in: defaults), "zh-Hans")
    }

    private func makeWord(id: String, hebrew: String, unpointed: String,
                          alternateSpellings: [String]? = nil,
                          frequencyRank: Int? = nil,
                          equivalentTo: String? = nil) -> StudyWord {
        StudyWord(
            id: id,
            hebrew: hebrew,
            hebrewUnpointed: unpointed,
            alternateSpellings: alternateSpellings,
            equivalentTo: equivalentTo,
            transliteration: "test",
            ipa: "/test/",
            meaningZh: "测试",
            partOfSpeech: "名词",
            grammarTag: "阳性",
            category: "greetings",
            frequency: .common,
            difficulty: .beginner,
            frequencyRank: frequencyRank,
            root: nil,
            note: "",
            sentence: nil
        )
    }
}

private final class MockStudyNotificationCenter: StudyNotificationCenter {
    var status: UNAuthorizationStatus = .authorized
    var requestResult = true
    var addedRequests: [UNNotificationRequest] = []
    var removedIdentifiers: [[String]] = []

    func authorizationStatus() async -> UNAuthorizationStatus { status }

    func requestAuthorization(options: UNAuthorizationOptions) async throws -> Bool {
        status = requestResult ? .authorized : .denied
        return requestResult
    }

    func add(_ request: UNNotificationRequest) async throws {
        addedRequests.append(request)
    }

    func removePendingNotificationRequests(withIdentifiers identifiers: [String]) {
        removedIdentifiers.append(identifiers)
    }
}

@MainActor
private final class MockStudySyncFolderStorage: StudySyncFolderStorage {
    var data: Data?
    var onNextWrite: (() -> Void)?
    private(set) var writeCount = 0

    func read(bookmarkData: Data, fileName: String) async throws -> (data: Data?, refreshedBookmark: Data?) {
        (data, nil)
    }

    func write(_ data: Data, replacing expected: Data?, bookmarkData: Data, fileName: String) async throws -> Data? {
        writeCount += 1
        let edit = onNextWrite
        onNextWrite = nil
        await Task.yield()
        edit?()
        guard self.data == expected else { throw StudySyncFolderConflict.changed }
        self.data = data
        return nil
    }
}
