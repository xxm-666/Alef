import Foundation
import Observation
import UIKit

enum CourseLessonEvaluation: String, Codable, CaseIterable, Identifiable {
    case independent
    case hinted
    case repractice

    var id: Self { self }

    var title: String {
        switch self {
        case .independent: studyL10n("能独立完成")
        case .hinted: studyL10n("给一个提示后能完成")
        case .repractice: studyL10n("需要再次带练")
        }
    }

    var subtitle: String {
        switch self {
        case .independent: studyL10n("不看范句即可换条件说对，核心词进入常规间隔复习")
        case .hinted: studyL10n("需要看开头词或元音点，后续复习优先加练")
        case .repractice: studyL10n("保留在待练状态，建议隔天重练本课对话")
        }
    }

    var symbol: String {
        switch self {
        case .independent: "checkmark.seal.fill"
        case .hinted: "lightbulb.fill"
        case .repractice: "arrow.counterclockwise.circle.fill"
        }
    }

    var isCompleted: Bool {
        self == .independent || self == .hinted
    }
}

enum Mastery: String, Codable, CaseIterable, Identifiable {
    case unlearned, learning, mastered

    var id: Self { self }
    var title: String {
        switch self {
        case .unlearned: studyL10n("未学习")
        case .learning: studyL10n("学习中")
        case .mastered: studyL10n("已掌握")
        }
    }

    var symbol: String {
        switch self {
        case .unlearned: "circle"
        case .learning: "circle.lefthalf.filled"
        case .mastered: "checkmark.circle.fill"
        }
    }
}

enum StudyTheme: String, Codable, CaseIterable, Identifiable {
    case system, white, parchment, rose, violet, dark

    var id: Self { self }
    var title: String {
        switch self {
        case .system: studyL10n("跟随系统")
        case .white: studyL10n("白色")
        case .parchment: studyL10n("羊皮纸")
        case .rose: studyL10n("玫瑰")
        case .violet: studyL10n("紫罗兰")
        case .dark: studyL10n("深色")
        }
    }
}

enum ReviewGrade: String, Codable, CaseIterable, Identifiable {
    case again, hard, good, easy

    var id: Self { self }

    var title: String {
        switch self {
        case .again: studyL10n("重来")
        case .hard: studyL10n("困难")
        case .good: studyL10n("记住")
        case .easy: studyL10n("轻松")
        }
    }

    var symbol: String {
        switch self {
        case .again: "arrow.counterclockwise"
        case .hard: "tortoise"
        case .good: "checkmark"
        case .easy: "bolt"
        }
    }

    var mastery: Mastery {
        self == .again || self == .hard ? .learning : .mastered
    }
}

struct ReviewSchedule: Codable, Equatable {
    struct Attempt: Codable, Equatable {
        let date: Date
        let grade: ReviewGrade
    }

    static let defaultEase = 2.5
    static let minEase = 1.3
    static let maxEase = 3.0
    static let maxIntervalDays = 180
    static let rememberedIntervalDays = 30

    let nextReviewAt: Int64
    let intervalDays: Int
    let easeFactor: Double
    let repetitions: Int
    let lapses: Int
    let lastReview: Attempt?
    let strength: Double?
    let updatedAt: Date?

    enum CodingKeys: String, CodingKey {
        case nextReviewAt, intervalDays, easeFactor, repetitions, lapses, lastReview, strength, updatedAt
    }

    init(nextReviewAt: Int64, intervalDays: Int, easeFactor: Double = defaultEase,
         repetitions: Int = 0, lapses: Int = 0, lastReview: Attempt? = nil,
         strength: Double? = nil, updatedAt: Date? = nil) {
        self.nextReviewAt = nextReviewAt
        self.intervalDays = intervalDays
        self.easeFactor = easeFactor
        self.repetitions = repetitions
        self.lapses = lapses
        self.lastReview = lastReview
        self.strength = strength
        self.updatedAt = updatedAt
    }

    init(from decoder: Decoder) throws {
        let container = try decoder.container(keyedBy: CodingKeys.self)
        let nextReviewAt = try container.decode(Int64.self, forKey: .nextReviewAt)
        let intervalDays = try container.decode(Int.self, forKey: .intervalDays)
        self.nextReviewAt = nextReviewAt
        self.intervalDays = intervalDays
        self.easeFactor = try container.decodeIfPresent(Double.self, forKey: .easeFactor) ?? Self.defaultEase
        self.repetitions = try container.decodeIfPresent(Int.self, forKey: .repetitions) ?? (intervalDays >= 3 ? 1 : 0)
        self.lapses = try container.decodeIfPresent(Int.self, forKey: .lapses) ?? 0
        self.lastReview = try container.decodeIfPresent(Attempt.self, forKey: .lastReview)
        self.strength = try container.decodeIfPresent(Double.self, forKey: .strength)
        self.updatedAt = try container.decodeIfPresent(Date.self, forKey: .updatedAt)
    }

    var reviewDate: Date { Date(timeIntervalSince1970: Double(nextReviewAt) / 1_000) }
    var lastChangeDate: Date {
        if let updatedAt { return updatedAt }
        if let lastReview { return lastReview.date }
        return Calendar.current.date(byAdding: .day, value: -intervalDays, to: reviewDate) ?? reviewDate
    }

    func isDue(at date: Date) -> Bool { reviewDate <= date }

    var isDue: Bool { isDue(at: .now) }

    func displayDate(relativeTo now: Date = .now, calendar: Calendar = .current) -> String {
        if isDue(at: now) { return studyL10n("已到期") }
        if calendar.isDate(reviewDate, inSameDayAs: now) { return studyL10n("今天") }
        if let tomorrow = calendar.date(byAdding: .day, value: 1, to: now),
           calendar.isDate(reviewDate, inSameDayAs: tomorrow) { return studyL10n("明天") }
        return reviewDate.formatted(.dateTime.month().day().locale(StudyLocalizationStore.shared.currentLanguage.locale))
    }

    var displayDate: String { displayDate(relativeTo: .now) }

    var intervalLabel: String { studyL10n("%lld 天", intervalDays) }

    var isValid: Bool {
        let validStrength = strength.map { $0.isFinite && (0...100).contains($0) } ?? true
        return nextReviewAt >= 0 && intervalDays >= 0 && easeFactor.isFinite
            && (1.0...5.0).contains(easeFactor) && repetitions >= 0 && lapses >= 0 && validStrength
    }

    func resolvedStrength(mastery: Mastery = .learning) -> Double {
        if let strength, strength.isFinite {
            return min(100, max(0, strength))
        }
        if mastery == .unlearned && repetitions == 0 { return 0 }
        if mastery == .mastered && repetitions == 0 { return 85 }
        return min(100, Double(25 + repetitions * 25))
    }

    var proficiencyReferenceDate: Date {
        updatedAt ?? lastReview?.date
            ?? reviewDate.addingTimeInterval(-Double(max(1, intervalDays)) * 86_400)
    }

    func proficiency(at now: Date = .now, mastery: Mastery = .learning) -> Int {
        let base = resolvedStrength(mastery: mastery)
        guard base > 0 else { return 0 }
        let elapsedDays = max(0, now.timeIntervalSince(proficiencyReferenceDate) / 86_400)
        let stabilityDays = Double(max(1, intervalDays))
        let graceDays = stabilityDays * 0.5
        if elapsedDays <= graceDays {
            return Int(round(base))
        }
        let overdue = elapsedDays - graceDays
        let retention = exp(-0.35 * (overdue / stabilityDays))
        let minimum = base >= 10 ? 10 : min(1, Int(round(base)))
        return max(minimum, min(100, Int(round(base * retention))))
    }

    func isDecayed(at now: Date = .now, mastery: Mastery = .learning) -> Bool {
        let base = Int(round(resolvedStrength(mastery: mastery)))
        return base > 0 && proficiency(at: now, mastery: mastery) < base
    }

    func practicing(strength: Double, on date: Date) -> Self {
        Self(nextReviewAt: nextReviewAt, intervalDays: intervalDays, easeFactor: easeFactor,
             repetitions: repetitions, lapses: lapses, lastReview: lastReview,
             strength: strength, updatedAt: date)
    }

    static func next(from current: ReviewSchedule?, grade: ReviewGrade, on date: Date,
                     calendar: Calendar = .current, recordsReview: Bool = true) -> ReviewSchedule {
        let ease = min(maxEase, max(minEase, current?.easeFactor ?? defaultEase))
        let reps = max(0, current?.repetitions ?? 0)
        let lapses = max(0, current?.lapses ?? 0)
        let prevInterval = max(1, current?.intervalDays ?? 1)
        let currentStrength = current.map { Double($0.proficiency(at: date)) } ?? 0
        let streakBonus = Double(min(20, reps * 7))

        let outcome: (interval: Int, newEase: Double, newReps: Int, newLapses: Int, strengthDelta: Double)
        switch grade {
        case .again:
            outcome = (1, max(minEase, ease - 0.2), 0, lapses + 1, -25)
        case .hard:
            let interval = reps == 0
                ? 1
                : min(maxIntervalDays, max(prevInterval + 1, Int(round(Double(prevInterval) * 1.2))))
            outcome = (interval, max(minEase, ease - 0.15), reps + 1, lapses, 12 + streakBonus)
        case .good:
            let interval: Int = switch reps {
            case 0: 3
            case 1: 7
            default: min(maxIntervalDays, max(prevInterval + 1, Int(round(Double(prevInterval) * ease))))
            }
            outcome = (interval, ease, reps + 1, lapses, 18 + streakBonus)
        case .easy:
            let interval = reps == 0
                ? 5
                : min(maxIntervalDays, max(prevInterval + 2, Int(round(Double(prevInterval) * ease * 1.3))))
            outcome = (interval, min(maxEase, ease + 0.15), reps + 1, lapses, 25 + streakBonus)
        }

        let minimumAfterMistake = currentStrength > 0 ? min(10, currentStrength) : 10
        let newStrength = grade == .again
            ? max(minimumAfterMistake, currentStrength + outcome.strengthDelta)
            : min(100, max(10, currentStrength + outcome.strengthDelta))
        let nextDate = calendar.date(byAdding: .day, value: outcome.interval, to: date) ?? date
        return ReviewSchedule(
            nextReviewAt: Int64(nextDate.timeIntervalSince1970 * 1_000),
            intervalDays: outcome.interval,
            easeFactor: outcome.newEase,
            repetitions: outcome.newReps,
            lapses: outcome.newLapses,
            lastReview: recordsReview ? Attempt(date: date, grade: grade) : current?.lastReview,
            strength: newStrength,
            updatedAt: date
        )
    }

    static func manual(mastery: Mastery, existing: ReviewSchedule?, on date: Date,
                       calendar: Calendar = .current) -> ReviewSchedule? {
        switch mastery {
        case .unlearned:
            return nil
        case .learning:
            let currentStrength = existing.map { Double($0.proficiency(at: date, mastery: .learning)) } ?? 0
            let nextDate = calendar.date(byAdding: .day, value: 1, to: date) ?? date
            return ReviewSchedule(
                nextReviewAt: Int64(nextDate.timeIntervalSince1970 * 1_000),
                intervalDays: 1,
                easeFactor: existing?.easeFactor ?? defaultEase,
                repetitions: 0,
                lapses: existing?.lapses ?? 0,
                lastReview: existing?.lastReview,
                strength: min(65, max(25, currentStrength)),
                updatedAt: date
            )
        case .mastered:
            if let existing, !existing.isDue(at: date), existing.intervalDays >= rememberedIntervalDays {
                return ReviewSchedule(
                    nextReviewAt: existing.nextReviewAt,
                    intervalDays: existing.intervalDays,
                    easeFactor: existing.easeFactor,
                    repetitions: existing.repetitions,
                    lapses: existing.lapses,
                    lastReview: existing.lastReview,
                    strength: 100,
                    updatedAt: date
                )
            }
            let nextDate = calendar.date(byAdding: .day, value: rememberedIntervalDays, to: date) ?? date
            return ReviewSchedule(
                nextReviewAt: Int64(nextDate.timeIntervalSince1970 * 1_000),
                intervalDays: rememberedIntervalDays,
                easeFactor: existing?.easeFactor ?? defaultEase,
                repetitions: max(3, existing?.repetitions ?? 3),
                lapses: existing?.lapses ?? 0,
                lastReview: existing?.lastReview,
                strength: 100,
                updatedAt: date
            )
        }
    }
}

struct StudyStatistics: Codable, Equatable {
    var streakDays = 0
    var lastActiveDate = ""
    var todayReviews = 0
    var totalReviews = 0

    // Old snapshots contain only aggregates. Keep them as a shared baseline,
    // then count new work independently for each installation and local day.
    private struct History: Codable, Equatable {
        var baselineTotal: Int
        var baselineDay: String
        var baselineToday: Int
        var baselineStreak: Int
        var days: [String: [String: Int]] = [:]
    }
    private var history: History?

    private var migratedHistory: History {
        history ?? History(baselineTotal: totalReviews, baselineDay: lastActiveDate,
                           baselineToday: todayReviews, baselineStreak: streakDays)
    }

    var isValid: Bool {
        guard min(streakDays, todayReviews, totalReviews) >= 0 else { return false }
        guard let history else { return true }
        guard min(history.baselineTotal, history.baselineToday, history.baselineStreak) >= 0 else { return false }
        return history.days.allSatisfy { day, counts in
            day.count == 10 && Self.dateFormatter.date(from: day) != nil && !counts.isEmpty
                && counts.allSatisfy { !$0.key.isEmpty && $0.value > 0 }
        }
    }

    private static func add(_ a: Int, _ b: Int) -> Int {
        a > Int.max - b ? Int.max : a + b
    }

    // An older client can read our totals and write them back without history.
    // Treat such totals as a lower bound so a round trip never counts them twice.
    private func historyForMerge(with other: Self) -> History {
        guard history == nil, let tracked = other.history else { return migratedHistory }
        var legacy = migratedHistory
        let recorded = tracked.days.reduce(0) { sum, entry in
            entry.key <= lastActiveDate ? entry.value.values.reduce(sum, Self.add) : sum
        }
        legacy.baselineTotal = max(0, totalReviews - recorded)
        if let counts = tracked.days[lastActiveDate] {
            legacy.baselineToday = max(0, todayReviews - counts.values.reduce(0, Self.add))
        }
        if lastActiveDate == other.lastActiveDate, todayReviews <= other.todayReviews {
            legacy.baselineDay = tracked.baselineDay
            legacy.baselineToday = tracked.baselineToday
            legacy.baselineStreak = tracked.baselineStreak
        }
        return legacy
    }

    func merged(with other: Self) -> Self {
        if self == other { return self }
        var combined = historyForMerge(with: other)
        let incoming = other.historyForMerge(with: self)
        combined.baselineTotal = max(combined.baselineTotal, incoming.baselineTotal)
        if incoming.baselineDay > combined.baselineDay {
            combined.baselineDay = incoming.baselineDay
            combined.baselineToday = incoming.baselineToday
            combined.baselineStreak = incoming.baselineStreak
        } else if incoming.baselineDay == combined.baselineDay {
            combined.baselineToday = max(combined.baselineToday, incoming.baselineToday)
            combined.baselineStreak = max(combined.baselineStreak, incoming.baselineStreak)
        }
        for (day, counts) in incoming.days {
            combined.days[day, default: [:]].merge(counts, uniquingKeysWith: max)
        }

        var result = Self()
        result.history = combined
        result.totalReviews = combined.baselineTotal
        result.lastActiveDate = combined.baselineDay
        result.todayReviews = combined.baselineToday
        result.streakDays = combined.baselineStreak
        for day in combined.days.keys.sorted() {
            let count = combined.days[day, default: [:]].values.reduce(0, Self.add)
            result.totalReviews = Self.add(result.totalReviews, count)
            if day == result.lastActiveDate {
                result.todayReviews = Self.add(result.todayReviews, count)
            } else if day > result.lastActiveDate, let date = Self.dateFormatter.date(from: day) {
                result.advance(to: day, date: date)
                result.todayReviews = count
            }
        }
        return result
    }

    private static let dateFormatter: DateFormatter = {
        let formatter = DateFormatter()
        formatter.locale = Locale(identifier: "en_US_POSIX")
        formatter.calendar = Calendar(identifier: .gregorian)
        formatter.dateFormat = "yyyy-MM-dd"
        return formatter
    }()

    var reviewsToday: Int { lastActiveDate == Self.dateFormatter.string(from: .now) ? todayReviews : 0 }

    func activeStreakDays(on date: Date = .now) -> Int {
        let today = Self.dateFormatter.string(from: date)
        let yesterday = Calendar.current.date(byAdding: .day, value: -1, to: date).map(Self.dateFormatter.string(from:))
        return lastActiveDate == today || lastActiveDate == yesterday ? streakDays : 0
    }

    private mutating func advance(to day: String, date: Date) {
        let previous = Self.dateFormatter.calendar.date(byAdding: .day, value: -1, to: date)
            .map(Self.dateFormatter.string(from:))
        streakDays = lastActiveDate == previous ? Self.add(streakDays, 1) : 1
        lastActiveDate = day
        todayReviews = 0
    }

    mutating func record(on date: Date, installation: String) {
        let today = Self.dateFormatter.string(from: date)
        if history == nil { history = migratedHistory }
        let prior = history?.days[today]?[installation] ?? 0
        history?.days[today, default: [:]][installation] = Self.add(prior, 1)
        if today > lastActiveDate { advance(to: today, date: date) }
        if today == lastActiveDate { todayReviews = Self.add(todayReviews, 1) }
        totalReviews = Self.add(totalReviews, 1)
    }
}

enum StudyAchievement: String, CaseIterable, Hashable, Identifiable {
    case firstPractice, tenLetters, alphabet, firstVocabularyGroup
    case twentyWords, fiftyWords, threeDays, sevenDays
    case comboThree, comboFive, comboTen

    static let storageKey = "alef.native.achievements.v1"
    static let comboGoals = Set([Self.comboThree, .comboFive, .comboTen].map(\.goal))

    var id: String { rawValue }

    var goal: Int {
        switch self {
        case .firstPractice, .firstVocabularyGroup: 1
        case .tenLetters: 10
        case .alphabet: 22
        case .twentyWords: 20
        case .fiftyWords: 50
        case .threeDays: 3
        case .sevenDays: 7
        case .comboThree: 3
        case .comboFive: 5
        case .comboTen: 10
        }
    }
}

struct StudyAchievementProgress: Equatable {
    var practiceCount = 0
    var masteredLetters = 0
    var masteredWords = 0
    var completedVocabularyGroups = 0
    var streakDays = 0
    var bestAnswerCombo = 0

    func value(for achievement: StudyAchievement) -> Int {
        switch achievement {
        case .firstPractice: practiceCount
        case .tenLetters, .alphabet: masteredLetters
        case .firstVocabularyGroup: completedVocabularyGroups
        case .twentyWords, .fiftyWords: masteredWords
        case .threeDays, .sevenDays: streakDays
        case .comboThree, .comboFive, .comboTen: bestAnswerCombo
        }
    }
}

struct StudyAnswerCelebration: Equatable, Identifiable {
    let id = UUID()
    let combo: Int

    var isMilestone: Bool { StudyAchievement.comboGoals.contains(combo) }
}

struct StudyAnswerRun {
    private(set) var combo = 0
    private(set) var celebration: StudyAnswerCelebration?

    mutating func record(correct: Bool, in progress: StudyProgress, isRetry: Bool = false) {
        guard correct else {
            combo = 0
            celebration = nil
            return
        }
        if !isRetry {
            combo += 1
            progress.recordBestAnswerCombo(combo)
        }
        celebration = StudyAnswerCelebration(combo: isRetry ? 0 : combo)
    }

    mutating func clearCelebration() {
        celebration = nil
    }
}

struct DailySpellingAnswer: Codable, Equatable {
    let input: String
    let correct: Bool
    var peeked: Bool? = nil

    var wasPeeked: Bool { peeked == true }
}

enum DailyVocabularyChoiceStage: Int, CaseIterable {
    case writtenMeaning, spokenWord, spokenMeaning

    var title: String {
        switch self {
        case .writtenMeaning: "看词选义"
        case .spokenWord: "听音选词"
        case .spokenMeaning: "听音选义"
        }
    }
}

struct DailyVocabularyChoices: Codable, Equatable {
    let wordOrder: [[Int]]
    var answered = 0
    var selectedWordID: String?

    init(wordCount: Int) {
        wordOrder = DailyVocabularyChoiceStage.allCases.map { _ in (0..<wordCount).shuffled() }
    }

    init(completedWordCount count: Int) {
        wordOrder = DailyVocabularyChoiceStage.allCases.map { _ in Array(0..<count) }
        answered = wordOrder.count * count
    }

    init(remapping source: Self, keeping indices: [Int], canonical: (String) -> String) {
        let offsets = Dictionary(uniqueKeysWithValues: indices.enumerated().map { ($1, $0) })
        wordOrder = source.wordOrder.map { order in order.compactMap { offsets[$0] } }
        let sequence = source.wordOrder.flatMap { $0 }
        answered = sequence.prefix(source.answered).filter { offsets[$0] != nil }.count
        if sequence.indices.contains(source.answered), offsets[sequence[source.answered]] != nil {
            selectedWordID = source.selectedWordID.map(canonical)
        }
    }

    func isValid(wordCount: Int) -> Bool {
        wordOrder.count == DailyVocabularyChoiceStage.allCases.count
            && (0...(wordOrder.count * wordCount)).contains(answered)
            && (selectedWordID.map { !$0.isEmpty && answered < wordOrder.count * wordCount } ?? true)
            && wordOrder.allSatisfy { $0.count == wordCount && Set($0) == Set(0..<wordCount) }
    }
}

struct DailyVocabularyGroup: Codable, Equatable, Identifiable {
    let wordIds: [String]
    var studied = 0
    var answers: [DailySpellingAnswer] = []
    var feedbackPending = false
    var practiceRound: Int? = nil
    var choices: DailyVocabularyChoices? = nil
    var spellingPeeked: Bool? = nil

    var id: String { wordIds.first ?? "" }
    var roundCount: Int { max(0, practiceRound ?? 0) }
    var hasStarted: Bool { studied > 0 || roundCount > 0 }
    var isComplete: Bool { answers.count == wordIds.count && !feedbackPending }
    var correctCount: Int { answers.filter(\.correct).count }
    var answerCombo: Int { answers.reversed().prefix(while: { $0.correct && !$0.wasPeeked }).count }
    var choiceStage: DailyVocabularyChoiceStage? {
        guard let choices, !wordIds.isEmpty else { return nil }
        return DailyVocabularyChoiceStage(rawValue: choices.answered / wordIds.count)
    }
    var choiceOffset: Int { (choices?.answered ?? 0) % max(1, wordIds.count) }
    var choiceWordID: String? {
        guard let choices, let stage = choiceStage else { return nil }
        return wordIds[choices.wordOrder[stage.rawValue][choiceOffset]]
    }
    // A group can shrink on either device. Compare the work on the shared word
    // itself, so progress on its neighbours cannot change the winner on retry.
    private func progressRank(at index: Int) -> (Int, Int, Int, Int) {
        let spelling: Int
        if answers.indices.contains(index) {
            spelling = feedbackPending && index == answers.count - 1 ? 2 : 3
        } else {
            spelling = spellingPeeked == true && index == answers.count ? 1 : 0
        }
        var steps = answers.isEmpty ? 0 : DailyVocabularyChoiceStage.allCases.count * 2
        if let choices {
            let sequence = choices.wordOrder.flatMap { $0 }
            steps = sequence.prefix(choices.answered).filter { $0 == index }.count * 2
            if choices.selectedWordID != nil, sequence.indices.contains(choices.answered),
               sequence[choices.answered] == index { steps += 1 }
        }
        return (roundCount, spelling, steps, index < studied ? 1 : 0)
    }

    private func advances(_ other: Self) -> Bool {
        guard wordIds == other.wordIds else { return false }
        var advanced = false
        for index in wordIds.indices {
            let current = progressRank(at: index)
            let prior = other.progressRank(at: index)
            if current < prior { return false }
            if current > prior { advanced = true }
        }
        return advanced
    }

    static func nonOverlapping(_ groups: [Self], canonical: (String) -> String = { $0 })
        -> [(source: Int, group: Self)] {
        var owner: [String: (group: Int, index: Int)] = [:]
        for (source, group) in groups.enumerated() {
            for (index, word) in group.wordIds.enumerated() {
                let id = canonical(word)
                if let prior = owner[id] {
                    let previous = groups[prior.group]
                    let a = previous.progressRank(at: prior.index)
                    let b = group.progressRank(at: index)
                    // If one snapshot advances an intact group, keep its other
                    // words together, including their shuffled order and cursor.
                    if a > b || (a == b && !group.advances(previous)) { continue }
                }
                owner[id] = (source, index)
            }
        }
        var kept = Array(repeating: [Int](), count: groups.count)
        for position in owner.values { kept[position.group].append(position.index) }
        return groups.indices.compactMap { source in
            guard let group = groups[source].keeping(kept[source].sorted(), canonical: canonical) else { return nil }
            return (source, group)
        }
    }

    // A migration or a second device can claim part of a group. Keep progress on
    // the remaining words, including the position in each shuffled choice round.
    func keeping(_ indices: [Int], canonical: (String) -> String = { $0 }) -> Self? {
        guard !indices.isEmpty else { return nil }
        let retainedAnswers = indices.compactMap { answers.indices.contains($0) ? answers[$0] : nil }
        var retainedChoices = choices.map { DailyVocabularyChoices(remapping: $0, keeping: indices, canonical: canonical) }
        if choices == nil && !answers.isEmpty && retainedAnswers.isEmpty {
            // Legacy spelling rounds had no choices. Don't send a surviving word
            // back through three quizzes when only the answered prefix was removed.
            retainedChoices = DailyVocabularyChoices(completedWordCount: indices.count)
        }
        return Self(wordIds: indices.map { canonical(wordIds[$0]) },
                    studied: indices.filter { $0 < studied }.count,
                    answers: retainedAnswers,
                    feedbackPending: feedbackPending && indices.contains(answers.count - 1),
                    practiceRound: practiceRound,
                    choices: retainedChoices,
                    spellingPeeked: indices.contains(answers.count) ? spellingPeeked : nil)
    }
    var status: String {
        if isComplete { return studyL10n("拼对 %lld / %lld", correctCount, wordIds.count) }
        if let choiceStage {
            let submitted = choiceOffset + (choices?.selectedWordID == nil ? 0 : 1)
            return "\(studyL10n(choiceStage.title)) \(submitted) / \(wordIds.count)"
        }
        if studied == wordIds.count { return studyL10n("拼写 %lld / %lld", answers.count, wordIds.count) }
        if studied > 0 { return studyL10n("认读 %lld / %lld", studied, wordIds.count) }
        return roundCount > 0 ? studyL10n("第 %lld 轮 · 准备重练", roundCount + 1) : studyL10n("准备认读")
    }
}

struct DailyVocabularyPlan: Codable, Equatable {
    static let storageKey = "alef.dailyVocabulary.v1"
    static let groupOptions = [1, 2, 3]
    static let groupSize = 5
    static let maxGroupsPerDay = 20

    var day = ""
    var groupsPerDay = 2
    var groups: [DailyVocabularyGroup] = []
    var spellingCombo: Int? = nil
    var usesBeginnerFirstSelection: Bool? = nil
    struct Completion: Codable, Equatable, Comparable {
        let day: String
        let round: Int

        static func < (a: Self, b: Self) -> Bool { (a.day, a.round) < (b.day, b.round) }
    }

    // At most one stamp per word and one origin per carried group. This lets a
    // device distinguish a stale attempt from a later, intentional replay even
    // after both devices have independently moved to the next day.
    var completedThrough: [String: Completion]? = nil
    var carriedFrom: [String: String]? = nil

    func completionHistory(before newDay: String) -> [String: Completion]? {
        var history = (completedThrough ?? [:]).filter { $0.value.day < newDay }
        if day < newDay {
            for group in groups where group.isComplete {
                let stamp = Completion(day: day, round: group.roundCount)
                for id in group.wordIds { history[id] = stamp }
            }
        }
        return history.isEmpty ? nil : history
    }

    func origins(for kept: [DailyVocabularyGroup], on newDay: String) -> [String: String]? {
        var origins: [String: String] = [:]
        for group in kept where group.hasStarted && !group.isComplete {
            let origin = carriedFrom?[group.id] ?? day
            if !origin.isEmpty, origin < newDay { origins[group.id] = origin }
        }
        return origins.isEmpty ? nil : origins
    }

    var completedCount: Int { groups.filter(\.isComplete).count }
    var nextGroup: DailyVocabularyGroup? { groups.first { !$0.isComplete } }
    var hasStarted: Bool { groups.contains(where: \.hasStarted) }
    var answerCombo: Int {
        spellingCombo ?? groups.flatMap(\.answers).reversed().prefix(while: { $0.correct && !$0.wasPeeked }).count
    }

    static func dayKey(for date: Date) -> String {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = .current
        let components = calendar.dateComponents([.year, .month, .day], from: date)
        return String(format: "%04d-%02d-%02d", components.year ?? 0, components.month ?? 0, components.day ?? 0)
    }

    func plan(for date: Date, words: [StudyWord], mastery: [String: Mastery], schedule: [String: ReviewSchedule]) -> Self {
        let today = Self.dayKey(for: date)
        let isToday = day == today
        // Rebuild older plans once so their unopened groups use the new priority.
        let shouldReselect = isToday && usesBeginnerFirstSelection != true
        let available = Set(words.map(\.studyID))
        let valid = groups.filter { $0.hasStarted || $0.wordIds.allSatisfy(available.contains) }
        let isEligibleUnstarted: (DailyVocabularyGroup) -> Bool = { group in
            group.wordIds.allSatisfy { mastery[$0] != .mastered && schedule[$0] == nil }
        }
        if isToday, !shouldReselect, valid.count == groups.count,
           valid.allSatisfy({ $0.hasStarted || isEligibleUnstarted($0) }),
           groups.count >= groupsPerDay || remainingNewWordIds(from: words, mastery: mastery, schedule: schedule).isEmpty {
            return self
        }

        var assignments = valid.filter { group in
            if isToday {
                return group.hasStarted || (!shouldReselect && isEligibleUnstarted(group))
            }
            return group.hasStarted && !group.isComplete
        }
        let newIds = Self.newWordIDs(in: words, excluding: assignments, mastery: mastery, schedule: schedule)
        let groupLimit = shouldReselect ? max(groups.count, groupsPerDay) : groupsPerDay
        for offset in stride(from: 0, to: newIds.count, by: Self.groupSize) {
            guard assignments.count < groupLimit else { break }
            assignments.append(DailyVocabularyGroup(wordIds: Array(newIds.dropFirst(offset).prefix(Self.groupSize))))
        }
        return Self(day: today, groupsPerDay: groupsPerDay, groups: assignments,
                    spellingCombo: isToday ? spellingCombo : 0, usesBeginnerFirstSelection: true,
                    completedThrough: completionHistory(before: today), carriedFrom: origins(for: assignments, on: today))
    }

    func remainingNewWordIds(from words: [StudyWord], mastery: [String: Mastery], schedule: [String: ReviewSchedule]) -> [String] {
        Self.newWordIDs(in: words, excluding: groups, mastery: mastery, schedule: schedule)
    }

    static func newWordIDs(in words: [StudyWord], excluding groups: [DailyVocabularyGroup],
                           mastery: [String: Mastery], schedule: [String: ReviewSchedule]) -> [String] {
        var assigned = Set(groups.flatMap(\.wordIds))
        return words.compactMap { word in
            let id = word.studyID
            guard assigned.insert(id).inserted, mastery[id] != .mastered, schedule[id] == nil else { return nil }
            return id
        }
    }

    var isValid: Bool {
        guard Self.groupOptions.contains(groupsPerDay), groups.count <= Self.maxGroupsPerDay, (spellingCombo ?? 0) >= 0,
              completedThrough?.allSatisfy({ !$0.key.isEmpty && $0.value.day.count == 10
                  && $0.value.day < day && $0.value.round >= 0 }) != false,
              carriedFrom?.allSatisfy({ !$0.key.isEmpty && $0.value.count == 10 && $0.value < day }) != false,
              day.isEmpty ? groups.isEmpty : day.range(of: #"^[0-9]{4}-[0-9]{2}-[0-9]{2}$"#, options: .regularExpression) != nil
        else { return false }
        var ids = Set<String>()
        for group in groups {
            guard (1...Self.groupSize).contains(group.wordIds.count),
                  (0...group.wordIds.count).contains(group.studied), group.answers.count <= group.wordIds.count,
                  group.studied == group.wordIds.count || group.answers.isEmpty,
                  !group.feedbackPending || !group.answers.isEmpty,
                  group.spellingPeeked != true || (group.studied == group.wordIds.count && group.choiceStage == nil
                                                     && !group.feedbackPending && group.answers.count < group.wordIds.count),
                  group.answers.allSatisfy({ !$0.input.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty }),
                  group.wordIds.allSatisfy({ !$0.isEmpty && ids.insert($0).inserted })
            else { return false }
            if let choices = group.choices {
                guard choices.isValid(wordCount: group.wordIds.count), group.studied == group.wordIds.count,
                      group.choiceStage == nil || group.answers.isEmpty else { return false }
            }
        }
        return true
    }
}

enum StudyWordMistakeKind: String, Codable, CaseIterable, Hashable {
    case meaning, spelling

    var title: String { self == .meaning ? studyL10n("词义") : studyL10n("拼写") }
}

struct StudyWordMistake: Codable, Identifiable, Equatable {
    static let storageKey = "alef.native.wordMistakes.v1"

    let wordID: String
    let kind: StudyWordMistakeKind
    var count = 1
    var lastMissedAt: Date

    var id: String { "\(kind.rawValue):\(wordID)" }
}

struct StudyReviewBatch: Codable, Hashable {
    enum Kind: String, Codable, Hashable {
        case letters, meaning, spelling, expressions

        var title: String {
            switch self {
            case .letters: studyL10n("字母")
            case .meaning: studyL10n("单词词义")
            case .spelling: studyL10n("单词拼写")
            case .expressions: studyL10n("课程表达")
            }
        }
    }

    static let storageKey = "alef.native.reviewBatch.v1"
    static let limit = 10

    let kind: Kind
    let itemIDs: [String]

    var isValid: Bool {
        !itemIDs.isEmpty && itemIDs.count <= Self.limit
            && itemIDs.allSatisfy { !$0.isEmpty } && Set(itemIDs).count == itemIDs.count
    }

    func remaining(in dueIDs: Set<String>) -> Self? {
        let pending = itemIDs.filter(dueIDs.contains)
        return pending.isEmpty ? nil : Self(kind: kind, itemIDs: pending)
    }
}

@Observable final class StudyProgress {
    struct BackupUndo: Codable {
        let previous: [String: Data]
        let absent: [String]
        var applied: [String: Data]? = nil
        var appliedLearning: [String: Data]? = nil
    }

    enum BackupRestoreMode: Hashable {
        case keepCurrent, restoreSnapshot
    }

    private static let storageKey = "alef.native.progress.v1"
    private static let restoreKey = "alef.native.restore.v1"
    private static let migrationKey = "alef.native.didReadWebStorage.v1"
    private static let localUpdatedAtKey = "alef.sync.localUpdatedAt.v1"
    static let bestAnswerComboKey = "alef.native.bestAnswerCombo.v1"
    private static let achievementInputKeys: Set<String> = [
        "alef.mastery.v1", "alef.wordMastery.v1", "alef.studyStats.v1", DailyVocabularyPlan.storageKey, bestAnswerComboKey
    ]
    private static let learningBackupKeys = achievementInputKeys.union([
        "alef.wordSrs.v1", letterScheduleKey, StudyReviewBatch.storageKey,
        StudyWordMistake.storageKey, StudyAchievement.storageKey, courseEvaluationsKey,
        unlockedCourseStagesKey, expressionScheduleKey
    ])
    static let expressionScheduleKey = "alef.expressionSrs.v1"
    static let courseEvaluationsKey = "alef.courseEvaluations.v1"
    static let unlockedCourseStagesKey = "alef.unlockedCourseStages.v1"
    static let courseStageOrder = ["Pre-A1", "A1", "A2", "B1", "B2", "C1", "C2"]
    static let letterScheduleKey = "alef.native.letterSrs.v1"
    static let lastBackupAtKey = "alef.native.lastBackupAt.v1"
    static let userProfileKey = "alef.userProfile.v1"
    static let recentGlobalSearchesKey = "alef.globalSearchRecent.v1"
    static let appLanguageKey = "alef.appLanguage.v1"
    static let nonSyncedKeys: Set<String> = [
        lastBackupAtKey, "alef.activeView.v1", "alef.selectedLetterId.v1",
        StudyReviewBatch.storageKey, StudyWordMistake.storageKey, StudyAchievement.storageKey,
        bestAnswerComboKey, recentGlobalSearchesKey, appLanguageKey
    ]
    static let appearanceKey = "alef.native.appearance.v1"
    static let themeKey = "alef.theme.v1"
    static let dayThemeKey = "alef.dayTheme.v1"
    private enum AppearanceOverride: String, Codable {
        case manual, system, white
    }

    private let defaults: UserDefaults
    private let statisticsInstallation: String
    private let letterIDs: Set<String>
    private let wordIDs: Set<String>
    let wordIDRedirects: [String: String]

    func studyWordID(_ id: String) -> String { wordIDRedirects[id] ?? id }
    @ObservationIgnored private var entries: [String: Data]
    @ObservationIgnored private var readCache: [String: (Data, Any)] = [:]
    private(set) var restorePoint: BackupUndo?
    private(set) var syncRevision: Int = 0
    private(set) var localUpdatedAt: Int64 = 0
    private(set) var achievementProgress = StudyAchievementProgress()
    private(set) var earnedAchievements: Set<StudyAchievement> = []
    var widgetRequest: StudyWidgetRoute?

    private var cachedTheme: StudyTheme = .system
    private var cachedLetterMastery: [String: Mastery] = [:]
    private var cachedLetterSchedule: [String: ReviewSchedule] = [:]
    private var cachedWordMastery: [String: Mastery] = [:]
    private var cachedSchedule: [String: ReviewSchedule] = [:]
    private var cachedFavorites: [String] = []
    private var cachedStatistics = StudyStatistics()
    private var cachedDailyVocabulary = DailyVocabularyPlan()
    private var cachedLastBackupAt: Int64? = nil
    private var cachedSpeechRate: Double = 1
    private var cachedFeedbackEnabled = true
    private var cachedHapticsEnabled = true
    private var cachedPrefersRecordings = true
    private var cachedAlphabetFromRight = true
    private var cachedReminderPreferences = ReminderPreferences()
    private var cachedWordMistakes: [StudyWordMistake] = []
    private var cachedReviewBatch: StudyReviewBatch? = nil

    private var activeViewVersion = 0
    private var selectedLetterVersion = 0
    private var displayConfigVersion = 0
    private var wordsStateVersion = 0
    private var flashcardStateVersion = 0
    private var phraseFavoritesVersion = 0
    private var expressionScheduleVersion = 0
    private var courseEvaluationsVersion = 0
    private var pinnedWordPacksVersion = 0
    private var otherKeyVersion = 0

    static func savedLocaleCode(in defaults: UserDefaults = .standard) -> String {
        guard let stored = defaults.dictionary(forKey: storageKey) as? [String: Data],
              let raw = stored[appLanguageKey],
              let language = try? JSONDecoder().decode(StudyAppLanguage.self, from: raw) else {
            return StudyAppLanguage.system.resolvedCode
        }
        return language.resolvedCode
    }

    init(defaults: UserDefaults = .standard, letterIDs: Set<String> = [], wordIDs: Set<String> = [],
         retiredWordIds: [String: String] = [:]) {
        self.defaults = defaults
        let installationKey = "alef.device.statisticsInstallation"
        statisticsInstallation = defaults.string(forKey: installationKey) ?? UUID().uuidString
        defaults.set(statisticsInstallation, forKey: installationKey)
        self.letterIDs = letterIDs
        self.wordIDs = wordIDs
        self.wordIDRedirects = retiredWordIds
        entries = defaults.dictionary(forKey: Self.storageKey) as? [String: Data] ?? [:]
        restorePoint = defaults.data(forKey: Self.restoreKey).flatMap { try? JSONDecoder().decode(BackupUndo.self, from: $0) }
        localUpdatedAt = (defaults.object(forKey: Self.localUpdatedAtKey) as? NSNumber)?.int64Value ?? 0
        let loaded = entries
        entries = replacingRetiredWordIds(in: loaded)
        refreshCachedState(changedKeys: nil)
        if entries != loaded { save() }
    }

    var letterMastery: [String: Mastery] { cachedLetterMastery }
    var letterSchedule: [String: ReviewSchedule] { cachedLetterSchedule }
    var wordMastery: [String: Mastery] { cachedWordMastery }
    var learnedWidgetWordIDs: Set<String> {
        Set(cachedWordMastery.compactMap { $0.value == .unlearned ? nil : $0.key })
    }
    var schedule: [String: ReviewSchedule] { cachedSchedule }
    var favorites: [String] { cachedFavorites }
    var statistics: StudyStatistics { cachedStatistics }
    var dailyVocabulary: DailyVocabularyPlan { cachedDailyVocabulary }
    var needsLegacyMigration: Bool { !defaults.bool(forKey: Self.migrationKey) }

    var hasMeaningfulData: Bool {
        !wordMastery.isEmpty || !letterMastery.isEmpty || !schedule.isEmpty
            || !letterSchedule.isEmpty || !favorites.isEmpty || statistics.totalReviews > 0
    }

    var lastBackupAt: Int64? { cachedLastBackupAt }

    var lastBackupDate: Date? {
        lastBackupAt.map { Date(timeIntervalSince1970: Double($0) / 1_000) }
    }

    func markBackupExported(on date: Date = .now) {
        write(Int64(date.timeIntervalSince1970 * 1_000), for: Self.lastBackupAtKey)
    }

    func backupReminderMessage(on date: Date = .now, staleDays: Int = 7) -> String? {
        if statistics.totalReviews < 10 && wordMastery.isEmpty && letterMastery.isEmpty {
            return nil
        }
        guard let lastBackupDate else {
            return studyL10n("尚未备份学习记录。重签或换机前建议保存一份 JSON 备份。")
        }
        let days = max(0, Int(date.timeIntervalSince(lastBackupDate) / 86_400))
        guard days >= staleDays else { return nil }
        return studyL10n("距离上次备份已过 %lld 天，建议导出 JSON 备份到「文件」。", days)
    }

    private var appearanceOverride: AppearanceOverride { decodeEntry(Self.appearanceKey, default: .manual) }

    var theme: StudyTheme {
        get { cachedTheme }
        set {
            update { values, encoder in
                switch newValue {
                case .system:
                    values[Self.appearanceKey] = try encoder.encode(AppearanceOverride.system)
                case .white:
                    values[Self.appearanceKey] = try encoder.encode(AppearanceOverride.white)
                case .parchment, .rose, .violet, .dark:
                    values[Self.appearanceKey] = try encoder.encode(AppearanceOverride.manual)
                    let theme = try encoder.encode(newValue)
                    values[Self.themeKey] = theme
                    if newValue != .dark { values[Self.dayThemeKey] = theme }
                }
            }
        }
    }

    var speechRate: Double {
        get { cachedSpeechRate }
        set { write(newValue, for: "alef.speechRate.v1") }
    }

    var feedbackEnabled: Bool {
        get { cachedFeedbackEnabled }
        set { write(newValue, for: "alef.native.feedback.v1") }
    }

    var hapticsEnabled: Bool {
        get { cachedHapticsEnabled }
        set { write(newValue, for: "alef.native.haptics.v1") }
    }

    var prefersRecordings: Bool {
        get { cachedPrefersRecordings }
        set { write(newValue, for: "alef.native.recordings.v1") }
    }

    var alphabetFromRight: Bool {
        get { cachedAlphabetFromRight }
        set { write(newValue ? "rtl" : "ltr", for: "alef.order.v1") }
    }

    var showNiqqud: Bool {
        get { read("alef.wordsState.v1", default: WordPreferences()).showNiqqud }
        set {
            var prefs = read("alef.wordsState.v1", default: WordPreferences())
            guard prefs.showNiqqud != newValue else { return }
            prefs.showNiqqud = newValue
            write(prefs, for: "alef.wordsState.v1")
        }
    }

    var showCursive: Bool {
        get { read("alef.wordsState.v1", default: WordPreferences()).showCursive }
        set {
            var prefs = read("alef.wordsState.v1", default: WordPreferences())
            guard prefs.showCursive != newValue else { return }
            prefs.showCursive = newValue
            write(prefs, for: "alef.wordsState.v1")
        }
    }

    var reminderPreferences: ReminderPreferences {
        get { cachedReminderPreferences }
        set {
            guard newValue.isValid else { return }
            write(newValue, for: ReminderPreferences.storageKey)
        }
    }

    var wordMistakes: [StudyWordMistake] { cachedWordMistakes }

    var reviewBatch: StudyReviewBatch? { cachedReviewBatch }

    func beginReviewBatch(_ batch: StudyReviewBatch) {
        guard batch.isValid else { return }
        write(batch, for: StudyReviewBatch.storageKey)
    }

    func setLetter(_ id: String, mastery: Mastery, date: Date = .now) {
        if (letterMastery[id] ?? .unlearned) == mastery,
           effectiveLetterMastery(id, at: date) == mastery,
           (letterSchedule[id] == nil) == (mastery == .unlearned) { return }
        saveManual(id, masteryKey: "alef.mastery.v1", scheduleKey: Self.letterScheduleKey, mastery: mastery, date: date)
    }

    func completeLetterReview(_ id: String, grade: ReviewGrade, isRetry: Bool = false, date: Date = .now) {
        saveReview(id, masteryKey: "alef.mastery.v1", scheduleKey: Self.letterScheduleKey,
                   base: letterSchedule[id], grade: grade, recordStats: true, date: date, isRetry: isRetry)
    }

    func rateFlashcardLetter(_ id: String, grade: ReviewGrade, date: Date = .now) {
        if let existing = letterSchedule[id], !existing.isDue(at: date), grade != .again {
            recordLetterPractice(id, correct: true, date: date)
        } else {
            completeLetterReview(id, grade: grade, date: date)
        }
    }

    func completeLetterReview(_ id: String, correct: Bool, date: Date = .now) {
        completeLetterReview(id, grade: correct ? .good : .again, date: date)
    }

    @discardableResult
    func adjustLetterReview(_ id: String, base: ReviewSchedule?, grade: ReviewGrade, date: Date = .now) -> Bool {
        guard let current = letterSchedule[id], let attempt = current.lastReview, attempt.date == date,
              current == ReviewSchedule.next(from: base, grade: attempt.grade, on: date) else { return false }
        saveReview(id, masteryKey: "alef.mastery.v1", scheduleKey: Self.letterScheduleKey,
                   base: base, grade: grade, recordStats: false, date: date)
        return true
    }

    // A queued question may outlive a folder sync, manual edit or restore.
    // Only the formal due-review UI uses this check. A retry never advances SRS.
    func submitDueReview(_ id: String, kind: StudyReviewBatch.Kind, expected: ReviewSchedule?,
                         grade: ReviewGrade, date: Date = .now) -> Bool {
        guard let expected, expected.isDue(at: date) else { return false }
        switch kind {
        case .letters:
            guard letterSchedule[id] == expected else { return false }
            completeLetterReview(id, grade: grade, date: date)
        case .meaning, .spelling:
            guard schedule[studyWordID(id)] == expected else { return false }
            let recovery = expected.lapses > 0 && expected.intervalDays == 1 && grade == .good
            completeReview(id, grade: recovery ? .hard : grade,
                           mistakeKind: kind == .spelling ? .spelling : .meaning, date: date)
        case .expressions:
            guard expressionSchedule[id] == expected else { return false }
            completeExpressionReview(id, grade: grade, date: date)
        }
        return true
    }

    func setWord(_ id: String, mastery: Mastery, date: Date = .now) {
        let id = studyWordID(id)
        if (wordMastery[id] ?? .unlearned) == mastery,
           effectiveWordMastery(id, at: date) == mastery,
           (schedule[id] == nil) == (mastery == .unlearned) { return }
        saveManual(id, masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1", mastery: mastery, date: date)
    }

    func completeReview(_ id: String, grade: ReviewGrade, mistakeKind: StudyWordMistakeKind = .meaning,
                        isRetry: Bool = false, date: Date = .now) {
        let id = studyWordID(id)
        saveReview(id, masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1",
                   base: schedule[id], grade: grade, recordStats: true, date: date,
                   isRetry: isRetry, mistakeKind: mistakeKind)
    }

    func completeReview(_ id: String, correct: Bool, mistakeKind: StudyWordMistakeKind = .meaning,
                        isRetry: Bool = false, date: Date = .now) {
        let id = studyWordID(id)
        let recovering = schedule[id].map { $0.lapses > 0 && $0.intervalDays == 1 } ?? false
        let grade: ReviewGrade = correct ? (recovering ? .hard : .good) : .again
        completeReview(id, grade: grade, mistakeKind: mistakeKind, isRetry: isRetry, date: date)
    }

    func recordWordPractice(_ id: String, correct: Bool, date: Date = .now) {
        savePractice(studyWordID(id), masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1",
                     correct: correct, date: date)
    }

    func recordLetterPractice(_ id: String, correct: Bool, date: Date = .now) {
        savePractice(id, masteryKey: "alef.mastery.v1", scheduleKey: Self.letterScheduleKey,
                     correct: correct, date: date)
    }

    func wordProficiency(_ id: String, at date: Date = .now) -> Int {
        let id = studyWordID(id)
        let mastery = wordMastery[id] ?? .unlearned
        if let existing = schedule[id] {
            return existing.proficiency(at: date, mastery: mastery)
        }
        switch mastery {
        case .unlearned: return 0
        case .learning: return 35
        case .mastered: return 100
        }
    }

    func letterProficiency(_ id: String, at date: Date = .now) -> Int {
        let mastery = letterMastery[id] ?? .unlearned
        if let existing = letterSchedule[id] {
            return existing.proficiency(at: date, mastery: mastery)
        }
        switch mastery {
        case .unlearned: return 0
        case .learning: return 35
        case .mastered: return 100
        }
    }

    static func mastery(forProficiency proficiency: Int) -> Mastery {
        if proficiency >= 80 { return .mastered }
        if proficiency > 0 { return .learning }
        return .unlearned
    }

    func effectiveWordMastery(_ id: String, at date: Date = .now) -> Mastery {
        Self.mastery(forProficiency: wordProficiency(id, at: date))
    }

    func effectiveLetterMastery(_ id: String, at date: Date = .now) -> Mastery {
        Self.mastery(forProficiency: letterProficiency(id, at: date))
    }

    func quizWeight(forWord id: String, at date: Date = .now) -> Int {
        let id = studyWordID(id)
        let proficiency = wordProficiency(id, at: date)
        if wordMastery[id] == .mastered && proficiency >= 80 { return 1 }
        if proficiency >= 80 { return 2 }
        if proficiency >= 40 { return 5 }
        return 10
    }

    func quizWeight(forLetter id: String, at date: Date = .now) -> Int {
        let proficiency = letterProficiency(id, at: date)
        if letterMastery[id] == .mastered && proficiency >= 80 { return 1 }
        if proficiency >= 80 { return 2 }
        if proficiency >= 40 { return 5 }
        return 10
    }

    func weightedRandom<T>(from items: [T], weight: (T) -> Int) -> T? {
        let total = items.reduce(0) { $0 + max(1, weight($1)) }
        guard total > 0 else { return items.first }
        var target = Int.random(in: 0..<total)
        for item in items {
            let w = max(1, weight(item))
            if target < w { return item }
            target -= w
        }
        return items.last
    }

    func dailyVocabularyPlan(words: [StudyWord], date: Date = .now) -> DailyVocabularyPlan {
        dailyVocabulary.plan(for: date, words: words, mastery: wordMastery, schedule: schedule)
    }

    static let pinnedWordPacksKey = "alef.pinnedWordPacks.v1"
    static let dailyVocabularyPackKey = "alef.dailyVocabPack.v1"

    var pinnedWordPackIds: [String] {
        if let saved: [String] = read(Self.pinnedWordPacksKey, default: Optional<[String]>.none) { return saved }
        let preferences = read("alef.wordsState.v1", default: WordPreferences())
        let legacySelection = StudyWordPack.legacyCatalog.first { $0.id == preferences.activePackId }
        let suggested = StudyDistribution.isAppStore
            ? [StudyWordPack.courseStarterID, StudyWordPack.beginnerID, "pack_phrases", "pack_readings"]
            : StudyWordPack.defaultPinnedIDs
        return suggested + [legacySelection?.id].compactMap { $0 }
    }

    func isWordPackPinned(_ id: String) -> Bool {
        pinnedWordPackIds.contains(id)
    }

    func togglePinnedWordPack(_ id: String) {
        var current = pinnedWordPackIds
        if let idx = current.firstIndex(of: id) {
            current.remove(at: idx)
        } else {
            current.append(id)
        }
        write(current, for: Self.pinnedWordPacksKey)
    }

    var expressionSchedule: [String: ReviewSchedule] {
        read(Self.expressionScheduleKey, default: [:])
    }

    func completeExpressionReview(_ id: String, grade: ReviewGrade, date: Date = .now) {
        var schedules = expressionSchedule
        guard let schedule = schedules[id], schedule.isDue(at: date) else { return }
        schedules[id] = ReviewSchedule.next(from: schedule, grade: grade, on: date)
        var stats = statistics
        stats.record(on: date, installation: statisticsInstallation)
        update(reviews: [ReviewWrite(scheduleKey: Self.expressionScheduleKey, schedules: schedules, ids: [id])]) {
            entries, encoder in
            entries["alef.studyStats.v1"] = try encoder.encode(stats)
        }
    }

    var courseEvaluations: [String: CourseLessonEvaluation] {
        read(Self.courseEvaluationsKey, default: [:])
    }

    static let activeCourseStageKey = "alef.activeCourseStage.v1"

    var activeCourseStageCode: String {
        get { read(Self.activeCourseStageKey, default: "Pre-A1") }
        set { write(newValue, for: Self.activeCourseStageKey) }
    }

    func completedLessonCount(for summary: StudyCourseSummary) -> Int {
        let map = courseEvaluations
        return summary.lessonIds.filter { map[$0]?.isCompleted == true }.count
    }

    func totalCompletedCourseLessons(in catalog: [StudyCourseSummary]) -> Int {
        catalog.reduce(0) { $0 + completedLessonCount(for: $1) }
    }

    var manuallyUnlockedCourseStages: Set<String> {
        Set(read(Self.unlockedCourseStagesKey, default: [String]()))
    }

    func isCourseStageCompleted(_ summary: StudyCourseSummary) -> Bool {
        summary.lessonCount > 0 && completedLessonCount(for: summary) == summary.lessonCount
    }

    /// Keep course entry open so learners can start at their current level.
    static let enforcesCourseStageLock = false

    func isCourseStageUnlocked(_ code: String, in catalog: [StudyCourseSummary],
                               enforcingLock: Bool = StudyProgress.enforcesCourseStageLock) -> Bool {
        if !enforcingLock { return true }
        if code == Self.courseStageOrder.first { return true }
        if manuallyUnlockedCourseStages.contains(code) { return true }
        guard let index = Self.courseStageOrder.firstIndex(of: code), index > 0 else { return false }
        let prevCode = Self.courseStageOrder[index - 1]
        guard let prevSummary = catalog.first(where: { $0.code == prevCode }) else { return false }
        return isCourseStageCompleted(prevSummary)
    }

    func activeStageCode(for pack: StudyWordPack, in catalog: [StudyCourseSummary]) -> String {
        let packCodes = pack.courseStageCodes
        if packCodes.contains(activeCourseStageCode), isCourseStageUnlocked(activeCourseStageCode, in: catalog) {
            return activeCourseStageCode
        }
        if let firstUnlocked = packCodes.first(where: { isCourseStageUnlocked($0, in: catalog) }) {
            return firstUnlocked
        }
        return packCodes.first ?? "Pre-A1"
    }

    func unlockCourseStageByExam(_ code: String) {
        var unlocked = manuallyUnlockedCourseStages
        if let index = Self.courseStageOrder.firstIndex(of: code) {
            for idx in 0...index {
                unlocked.insert(Self.courseStageOrder[idx])
            }
        } else {
            unlocked.insert(code)
        }
        write(Array(unlocked).sorted(), for: Self.unlockedCourseStagesKey)
    }

    func courseEvaluation(for lessonId: String) -> CourseLessonEvaluation? {
        courseEvaluations[lessonId]
    }

    func setCourseEvaluation(_ evaluation: CourseLessonEvaluation, for lesson: StudyCourseLesson,
                             recordsNewAttempt: Bool = false, date: Date = .now) {
        var map = courseEvaluations
        let previous = map[lesson.id]
        let evaluationChanged = previous != evaluation
        if evaluationChanged {
            map[lesson.id] = evaluation
        }

        // Reopening an older lesson may introduce new expressions. Never repeat an
        // existing review merely because the learner edited their evaluation.
        let newAttempt = previous == nil || recordsNewAttempt
        var expressions = expressionSchedule
        let expressionIDs = Set(lesson.activeVocab.compactMap(\.expressionID)).filter {
            newAttempt || expressions[$0] == nil
        }
        let linkedIds = Set(lesson.activeVocab.compactMap(\.wordId).map(studyWordID)).filter {
            newAttempt || (schedule[$0] == nil && wordMastery[$0] == nil)
        }
        guard !linkedIds.isEmpty || !expressionIDs.isEmpty else {
            if evaluationChanged { write(map, for: Self.courseEvaluationsKey) }
            return
        }

        let grade: ReviewGrade = switch evaluation {
        case .independent: .good
        case .hinted: .hard
        case .repractice: .again
        }

        var values: [String: Mastery] = read("alef.wordMastery.v1", default: [:])
        var dates: [String: ReviewSchedule] = read("alef.wordSrs.v1", default: [:])
        var stats = statistics
        var mistakes = wordMistakes
        for id in expressionIDs {
            if let existing = expressions[id], !existing.isDue(at: date), grade != .again { continue }
            expressions[id] = ReviewSchedule.next(from: expressions[id], grade: grade, on: date)
            stats.record(on: date, installation: statisticsInstallation)
        }
        for wordId in linkedIds.sorted() {
            if let existing = dates[wordId], !existing.isDue(at: date), grade != .again {
                // Early exposure improves recall without advancing SRS or clearing a formal mistake.
                let current = existing.proficiency(at: date, mastery: values[wordId] ?? .learning)
                let strength = min(100, current + (grade == .hard ? 4 : 15))
                dates[wordId] = existing.practicing(strength: Double(strength), on: date)
                values[wordId] = Self.mastery(forProficiency: strength)
                continue
            }
            let nextSchedule = ReviewSchedule.next(from: dates[wordId], grade: grade, on: date, recordsReview: true)
            let nextProficiency = nextSchedule.proficiency(at: date, mastery: .learning)
            values[wordId] = Self.mastery(forProficiency: nextProficiency)
            dates[wordId] = nextSchedule
            stats.record(on: date, installation: statisticsInstallation)
            mistakes = Self.applyingMistake(to: mistakes, wordID: wordId, kind: .meaning,
                                            failed: grade == .again, formal: true, date: date)
        }
        let reviews = [
            ReviewWrite(scheduleKey: "alef.wordSrs.v1", schedules: dates, ids: linkedIds,
                        masteryKey: "alef.wordMastery.v1", mastery: values),
            ReviewWrite(scheduleKey: Self.expressionScheduleKey, schedules: expressions, ids: expressionIDs)
        ]
        update(reviews: reviews) { entries, encoder in
            if evaluationChanged {
                entries[Self.courseEvaluationsKey] = try encoder.encode(map)
            }
            if stats != statistics { entries["alef.studyStats.v1"] = try encoder.encode(stats) }
            if mistakes != wordMistakes {
                entries[StudyWordMistake.storageKey] = try encoder.encode(mistakes)
            }
        }
    }

    func completedLessonCount(in stage: StudyCourseStage) -> Int {
        let map = courseEvaluations
        return stage.allLessons.filter { map[$0.id]?.isCompleted == true }.count
    }

    func nextRecommendedLesson(in stage: StudyCourseStage) -> (unit: StudyCourseUnit, lesson: StudyCourseLesson)? {
        let map = courseEvaluations
        for unit in stage.units {
            if let next = unit.lessons.first(where: { map[$0.id]?.isCompleted != true }) {
                return (unit, next)
            }
        }
        if let firstUnit = stage.units.first, let firstLesson = firstUnit.lessons.first {
            return (firstUnit, firstLesson)
        }
        return nil
    }

    var dailyVocabularyPackId: String? {
        let raw: String = read(Self.dailyVocabularyPackKey, default: "")
        return raw.isEmpty ? nil : raw
    }

    var hasDailyVocabularyPackPreference: Bool {
        let saved: String? = read(Self.dailyVocabularyPackKey, default: nil)
        return saved != nil
    }

    func setDailyVocabularyPack(_ packId: String?, words: [StudyWord], date: Date = .now) {
        let normalized = packId ?? ""

        let today = DailyVocabularyPlan.dayKey(for: date)
        var plan = dailyVocabulary
        let isToday = plan.day == today
        var kept = isToday
            ? plan.groups.filter { $0.hasStarted }
            : plan.groups.filter { $0.hasStarted && !$0.isComplete }
        let newIds = DailyVocabularyPlan.newWordIDs(in: words, excluding: kept, mastery: wordMastery, schedule: schedule)
        let targetCount = max(kept.count, plan.groupsPerDay)
        for offset in stride(from: 0, to: newIds.count, by: DailyVocabularyPlan.groupSize) {
            guard kept.count < targetCount else { break }
            kept.append(DailyVocabularyGroup(wordIds: Array(newIds.dropFirst(offset).prefix(DailyVocabularyPlan.groupSize))))
        }
        plan = DailyVocabularyPlan(day: today, groupsPerDay: plan.groupsPerDay, groups: kept,
                                   spellingCombo: isToday ? plan.spellingCombo : 0, usesBeginnerFirstSelection: true,
                                   completedThrough: plan.completionHistory(before: today),
                                   carriedFrom: plan.origins(for: kept, on: today))
        update { entries, encoder in
            entries[Self.dailyVocabularyPackKey] = try encoder.encode(normalized)
            entries[DailyVocabularyPlan.storageKey] = try encoder.encode(plan)
        }
    }

    func prepareDailyVocabulary(words: [StudyWord], date: Date = .now) {
        let current = dailyVocabulary
        var plan = current.plan(for: date, words: words, mastery: wordMastery, schedule: schedule)
        for index in plan.groups.indices {
            let group = plan.groups[index]
            if group.studied == group.wordIds.count && group.choices == nil && group.answers.isEmpty {
                plan.groups[index].choices = DailyVocabularyChoices(wordCount: group.wordIds.count)
            }
            // Older saves can be waiting for confirmation after an already scored answer.
            if let selected = group.choices?.selectedWordID, selected == group.choiceWordID {
                plan.groups[index].choices?.selectedWordID = nil
                plan.groups[index].choices?.answered += 1
            }
            if group.feedbackPending && group.answers.last?.correct == true {
                plan.groups[index].feedbackPending = false
            }
        }
        if current != plan { write(plan, for: DailyVocabularyPlan.storageKey) }
    }

    func setDailyVocabularyLimit(_ count: Int, words: [StudyWord], date: Date = .now) {
        guard DailyVocabularyPlan.groupOptions.contains(count) else { return }
        var plan = dailyVocabularyPlan(words: words, date: date)
        guard plan.groupsPerDay != count else { return }
        plan.groupsPerDay = count
        if plan.groups.count < count {
            let newIds = plan.remainingNewWordIds(from: words, mastery: wordMastery, schedule: schedule)
            for offset in stride(from: 0, to: newIds.count, by: DailyVocabularyPlan.groupSize) {
                guard plan.groups.count < count else { break }
                plan.groups.append(DailyVocabularyGroup(wordIds: Array(newIds.dropFirst(offset).prefix(DailyVocabularyPlan.groupSize))))
            }
        } else if plan.groups.count > count {
            while plan.groups.count > count, let last = plan.groups.last, !last.hasStarted {
                plan.groups.removeLast()
            }
        }
        write(plan, for: DailyVocabularyPlan.storageKey)
    }

    @discardableResult
    func addDailyVocabularyGroup(words: [StudyWord], date: Date = .now) -> DailyVocabularyGroup? {
        var plan = dailyVocabularyPlan(words: words, date: date)
        guard plan.groups.count < DailyVocabularyPlan.maxGroupsPerDay else { return nil }
        let newIds = plan.remainingNewWordIds(from: words, mastery: wordMastery, schedule: schedule)
        guard !newIds.isEmpty else { return nil }
        let added = DailyVocabularyGroup(wordIds: Array(newIds.prefix(DailyVocabularyPlan.groupSize)))
        plan.groups.append(added)
        write(plan, for: DailyVocabularyPlan.storageKey)
        return added
    }

    @discardableResult
    func restartDailyVocabularyGroup(_ expected: DailyVocabularyGroup, day: String) -> Bool {
        var plan = dailyVocabulary
        guard plan.day == day, expected.isComplete,
              let index = plan.groups.firstIndex(of: expected) else { return false }
        plan.spellingCombo = plan.answerCombo
        plan.groups[index].studied = 0
        plan.groups[index].answers = []
        plan.groups[index].feedbackPending = false
        plan.groups[index].practiceRound = expected.roundCount + 1
        plan.carriedFrom?[expected.id] = nil
        if plan.carriedFrom?.isEmpty == true { plan.carriedFrom = nil }
        plan.groups[index].choices = nil
        plan.groups[index].spellingPeeked = nil
        write(plan, for: DailyVocabularyPlan.storageKey)
        return true
    }

    @discardableResult
    func advanceDailyVocabulary(_ expected: DailyVocabularyGroup, day: String) -> Bool {
        var plan = dailyVocabulary
        guard plan.day == day, !expected.isComplete,
              let index = plan.groups.firstIndex(of: expected) else { return false }
        if expected.studied < expected.wordIds.count {
            plan.groups[index].studied += 1
            if plan.groups[index].studied == expected.wordIds.count {
                plan.groups[index].choices = DailyVocabularyChoices(wordCount: expected.wordIds.count)
            }
        } else if expected.feedbackPending {
            plan.groups[index].feedbackPending = false
        } else if expected.choices?.selectedWordID != nil {
            plan.groups[index].choices?.selectedWordID = nil
            plan.groups[index].choices?.answered += 1
        } else {
            return false
        }
        write(plan, for: DailyVocabularyPlan.storageKey)
        return true
    }

    @discardableResult
    func answerDailyVocabularyChoice(_ expected: DailyVocabularyGroup, day: String, selectedWordID: String,
                                     date: Date = .now) -> Bool {
        var plan = dailyVocabulary
        guard plan.day == day, let wordID = expected.choiceWordID, expected.choices?.selectedWordID == nil,
              !selectedWordID.isEmpty,
              let index = plan.groups.firstIndex(of: expected) else { return false }
        if selectedWordID == wordID {
            plan.groups[index].choices?.answered += 1
            savePractice(wordID, masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1",
                         correct: true, date: date, dailyPlan: plan)
        } else {
            plan.groups[index].choices?.selectedWordID = selectedWordID
            saveDailyPractice(plan, on: date)
        }
        return true
    }

    func markDailyVocabularySpellingPeeked(_ expected: DailyVocabularyGroup, day: String) -> Bool {
        var plan = dailyVocabulary
        guard plan.day == day, expected.studied == expected.wordIds.count, expected.choiceStage == nil,
              !expected.feedbackPending, !expected.isComplete,
              let index = plan.groups.firstIndex(of: expected) else { return false }
        plan.groups[index].spellingPeeked = true
        write(plan, for: DailyVocabularyPlan.storageKey)
        return true
    }

    private func saveDailyPractice(_ plan: DailyVocabularyPlan, on date: Date) {
        var stats = statistics
        stats.record(on: date, installation: statisticsInstallation)
        update { entries, encoder in
            entries["alef.studyStats.v1"] = try encoder.encode(stats)
            entries[DailyVocabularyPlan.storageKey] = try encoder.encode(plan)
        }
    }

    func answerDailyVocabulary(_ expected: DailyVocabularyGroup, day: String, word: StudyWord, input: String,
                               date: Date = .now) -> DailySpellingAnswer? {
        var plan = dailyVocabulary
        let answer = input.trimmingCharacters(in: .whitespacesAndNewlines)
        guard plan.day == day, !expected.isComplete, let index = plan.groups.firstIndex(of: expected),
              !answer.isEmpty, expected.studied == expected.wordIds.count, expected.choiceStage == nil, !expected.feedbackPending,
              expected.wordIds.indices.contains(expected.answers.count), expected.wordIds[expected.answers.count] == word.studyID
        else { return nil }
        let usedHint = expected.spellingPeeked == true
        let attempt = DailySpellingAnswer(input: answer, correct: word.acceptsSpelling(answer), peeked: usedHint ? true : nil)
        plan.spellingCombo = attempt.correct && !usedHint ? min(plan.answerCombo, Int.max - 1) + 1 : 0
        plan.groups[index].answers.append(attempt)
        plan.groups[index].feedbackPending = !attempt.correct
        plan.groups[index].spellingPeeked = nil
        if usedHint && attempt.correct {
            saveDailyPractice(plan, on: date)
            return attempt
        }
        if expected.roundCount > 0, let existing = schedule[word.studyID],
           existing.repetitions > 0 || existing.lapses > 0 || existing.lastReview != nil {
            savePractice(word.studyID, masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1",
                         correct: attempt.correct, date: date, dailyPlan: plan, mistakeKind: .spelling)
            return attempt
        }
        saveReview(word.studyID, masteryKey: "alef.wordMastery.v1", scheduleKey: "alef.wordSrs.v1",
                   base: schedule[word.studyID], grade: attempt.correct ? .good : .again,
                   recordStats: true, date: date, dailyPlan: plan, mistakeKind: .spelling,
                   answerCombo: plan.answerCombo)
        return attempt
    }

    private func saveManual(_ id: String, masteryKey: String, scheduleKey: String, mastery: Mastery, date: Date) {
        var values: [String: Mastery] = read(masteryKey, default: [:])
        var dates: [String: ReviewSchedule] = read(scheduleKey, default: [:])
        values[id] = mastery
        if let updated = ReviewSchedule.manual(mastery: mastery, existing: dates[id], on: date) {
            dates[id] = updated
        } else {
            dates.removeValue(forKey: id)
        }
        var stats = statistics
        stats.record(on: date, installation: statisticsInstallation)
        let review = ReviewWrite(scheduleKey: scheduleKey, schedules: dates, ids: [id],
                                 masteryKey: masteryKey, mastery: values)
        update(reviews: [review]) { entries, encoder in
            entries["alef.studyStats.v1"] = try encoder.encode(stats)
        }
    }

    private func savePractice(_ id: String, masteryKey: String, scheduleKey: String, correct: Bool, date: Date,
                              dailyPlan: DailyVocabularyPlan? = nil, mistakeKind: StudyWordMistakeKind? = nil) {
        var values: [String: Mastery] = read(masteryKey, default: [:])
        var dates: [String: ReviewSchedule] = read(scheduleKey, default: [:])
        let currentMastery = values[id] ?? .unlearned
        let existing = dates[id]
        let currentStrength: Double = if let existing {
            Double(existing.proficiency(at: date, mastery: currentMastery))
        } else {
            switch currentMastery {
            case .unlearned: 0
            case .learning: 35
            case .mastered: 100
            }
        }
        let newStrength: Double = if correct {
            if dailyPlan != nil { min(100, currentStrength + 4) }
            else { currentStrength == 0 ? 25 : min(100, currentStrength + 15) }
        } else {
            max(currentStrength > 0 ? min(10, currentStrength) : 10, currentStrength - 15)
        }
        let nextSchedule: ReviewSchedule
        if let existing {
            nextSchedule = existing.practicing(strength: newStrength, on: date)
        } else {
            let nextDate = Calendar.current.date(byAdding: .day, value: 1, to: date) ?? date
            nextSchedule = ReviewSchedule(
                nextReviewAt: Int64(nextDate.timeIntervalSince1970 * 1_000),
                intervalDays: 1,
                easeFactor: ReviewSchedule.defaultEase,
                repetitions: correct && dailyPlan == nil ? 1 : 0,
                lapses: correct ? 0 : 1,
                lastReview: nil,
                strength: newStrength,
                updatedAt: date
            )
        }
        values[id] = Self.mastery(forProficiency: Int(round(newStrength)))
        dates[id] = nextSchedule
        var stats = statistics
        stats.record(on: date, installation: statisticsInstallation)
        let mistakes = mistakeKind.map { updatedMistakes(wordID: id, kind: $0, failed: !correct, formal: false, date: date) }
        let review = ReviewWrite(scheduleKey: scheduleKey, schedules: dates, ids: [id],
                                 masteryKey: masteryKey, mastery: values)
        update(reviews: [review]) { entries, encoder in
            entries["alef.studyStats.v1"] = try encoder.encode(stats)
            if let mistakes, mistakes != wordMistakes {
                entries[StudyWordMistake.storageKey] = try encoder.encode(mistakes)
            }
            if let dailyPlan {
                entries[DailyVocabularyPlan.storageKey] = try encoder.encode(dailyPlan)
                if dailyPlan.answerCombo > achievementProgress.bestAnswerCombo {
                    entries[Self.bestAnswerComboKey] = try encoder.encode(dailyPlan.answerCombo)
                }
            }
        }
    }

    private func saveReview(_ id: String, masteryKey: String, scheduleKey: String, base: ReviewSchedule?,
                            grade: ReviewGrade, recordStats: Bool, date: Date,
                            dailyPlan: DailyVocabularyPlan? = nil, isRetry: Bool = false,
                            mistakeKind: StudyWordMistakeKind? = nil, answerCombo: Int = 0) {
        if isRetry {
            recordStudy(on: date)
            return
        }
        var values: [String: Mastery] = read(masteryKey, default: [:])
        var dates: [String: ReviewSchedule] = read(scheduleKey, default: [:])
        let nextSchedule = ReviewSchedule.next(from: base, grade: grade, on: date, recordsReview: dailyPlan == nil)
        let nextProficiency = nextSchedule.proficiency(at: date, mastery: .learning)
        values[id] = Self.mastery(forProficiency: nextProficiency)
        dates[id] = nextSchedule
        var stats = statistics
        if recordStats { stats.record(on: date, installation: statisticsInstallation) }
        let mistakes = mistakeKind.map { kind in
            updatedMistakes(wordID: id, kind: kind, failed: grade == .again, formal: dailyPlan == nil, date: date)
        }
        let review = ReviewWrite(scheduleKey: scheduleKey, schedules: dates, ids: [id],
                                 masteryKey: masteryKey, mastery: values)
        update(reviews: [review]) { entries, encoder in
            if recordStats { entries["alef.studyStats.v1"] = try encoder.encode(stats) }
            if let mistakes, mistakes != wordMistakes {
                entries[StudyWordMistake.storageKey] = try encoder.encode(mistakes)
            }
            if let dailyPlan { entries[DailyVocabularyPlan.storageKey] = try encoder.encode(dailyPlan) }
            if answerCombo > achievementProgress.bestAnswerCombo {
                entries[Self.bestAnswerComboKey] = try encoder.encode(answerCombo)
            }
        }
    }

    private func updatedMistakes(wordID: String, kind: StudyWordMistakeKind,
                                 failed: Bool, formal: Bool, date: Date) -> [StudyWordMistake] {
        Self.applyingMistake(to: wordMistakes, wordID: wordID, kind: kind, failed: failed, formal: formal, date: date)
    }

    private static func applyingMistake(to current: [StudyWordMistake], wordID: String, kind: StudyWordMistakeKind,
                                        failed: Bool, formal: Bool, date: Date) -> [StudyWordMistake] {
        var mistakes = current
        if let index = mistakes.firstIndex(where: { $0.wordID == wordID && $0.kind == kind }) {
            if failed {
                if mistakes[index].count < Int.max { mistakes[index].count += 1 }
                mistakes[index].lastMissedAt = date
            } else if formal {
                mistakes.remove(at: index)
            }
        } else if failed {
            mistakes.append(StudyWordMistake(wordID: wordID, kind: kind, lastMissedAt: date))
        }
        return mistakes
    }

    func toggleFavorite(_ id: String) {
        let id = studyWordID(id)
        var selected = favorites
        if let index = selected.firstIndex(of: id) {
            selected.remove(at: index)
        } else {
            selected.append(id)
        }
        write(selected, for: "alef.favoriteWords.v1")
    }

    func recordStudy(on date: Date = .now) {
        var stats = statistics
        stats.record(on: date, installation: statisticsInstallation)
        write(stats, for: "alef.studyStats.v1")
    }

    func recordBestAnswerCombo(_ combo: Int) {
        guard combo > achievementProgress.bestAnswerCombo else { return }
        write(combo, for: Self.bestAnswerComboKey)
    }

    func read<Value: Decodable>(_ key: String, default defaultValue: Value) -> Value {
        observeKey(key)
        return decodeEntry(key, default: defaultValue)
    }

    private func decodeEntry<Value: Decodable>(_ key: String, default defaultValue: Value) -> Value {
        guard let data = entries[key] else { return defaultValue }
        if let cached = readCache[key], cached.0 == data, let typed = cached.1 as? Value {
            return typed
        }
        guard let value = try? JSONDecoder().decode(Value.self, from: data) else {
            return defaultValue
        }
        readCache[key] = (data, value)
        return value
    }

    private func observeKey(_ key: String) {
        switch key {
        case "alef.activeView.v1": _ = activeViewVersion
        case "alef.selectedLetterId.v1": _ = selectedLetterVersion
        case "alef.displayConfig.v1": _ = displayConfigVersion
        case "alef.wordsState.v1": _ = wordsStateVersion
        case "alef.flashcardState.v1": _ = flashcardStateVersion
        case "alef.native.phraseFavorites.v1": _ = phraseFavoritesVersion
        case Self.expressionScheduleKey: _ = expressionScheduleVersion
        case Self.courseEvaluationsKey: _ = courseEvaluationsVersion
        case Self.pinnedWordPacksKey: _ = pinnedWordPacksVersion
        default: _ = otherKeyVersion
        }
    }

    func write<Value: Encodable>(_ value: Value, for key: String) {
        update { entries, encoder in entries[key] = try encoder.encode(value) }
    }

    func completeLegacyMigration(_ raw: [String: String]) {
        var migrated = entries
        for (key, value) in raw where migrated[key] == nil && key.hasPrefix("alef.") {
            let data = Data(value.utf8)
            guard (try? JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)) != nil,
                  (try? Self.validateBackupEntry(key, data: data)) != nil else { continue }
            migrated[key] = data
        }
        saveLocalEntries(replacingRetiredWordIds(in: migrated))
        defaults.set(true, forKey: Self.migrationKey)
    }

    func exportBackup() throws -> Data {
        var document: [String: Any] = [:]
        for (key, data) in entries where key != StudySyncMerger.itemVersionsKey {
            document[key] = try JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)
        }
        return try JSONSerialization.data(withJSONObject: [
            "app": "Alef",
            "version": 1,
            "exportedAt": ISO8601DateFormatter().string(from: .now),
            "data": document
        ], options: [.prettyPrinted, .sortedKeys])
    }

    func previewBackup(_ data: Data) throws -> [String: Data] {
        var restored = try Self.decodeBackupEntries(data).entries
        // A backup made before native appearance overrides can still restore its theme.
        if restored[Self.themeKey] != nil, restored[Self.appearanceKey] == nil, appearanceOverride != .manual {
            restored[Self.appearanceKey] = try JSONEncoder().encode(AppearanceOverride.manual)
        }
        return restored
    }

    func backupExportDate(_ data: Data) -> Date? {
        let root = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any]
        return (root?["exportedAt"] as? String).flatMap(Self.parseIsoDate)
    }

    private static func decodeBackupEntries(_ data: Data) throws -> (entries: [String: Data], root: [String: Any]) {
        guard let root = (try? JSONSerialization.jsonObject(with: data)) as? [String: Any],
              root["app"] as? String == "Alef", root["version"] as? Int == 1,
              let values = root["data"] as? [String: Any] else { throw BackupError.invalid }

        var restored: [String: Data] = [:]
        for (key, value) in values where key.hasPrefix("alef.") {
            let data = try JSONSerialization.data(withJSONObject: value, options: .fragmentsAllowed)
            try validateBackupEntry(key, data: data)
            restored[key] = data
        }
        guard !restored.isEmpty else { throw BackupError.invalid }
        return (restored, root)
    }

    func backupRestoreEntries(_ backup: [String: Data], mode: BackupRestoreMode) -> [String: Data] {
        // Use per-item versions from imported sync files to resolve aliases
        // before discarding the source device's timestamps.
        let incoming = replacingRetiredWordIds(in: backup).filter { $0.key != StudySyncMerger.itemVersionsKey }
        let hasIncomingLearning = incoming.keys.contains(where: Self.learningBackupKeys.contains)
        if mode == .restoreSnapshot {
            let base = hasIncomingLearning ? entries.filter { !Self.learningBackupKeys.contains($0.key) } : entries
            return base.merging(incoming) { _, restored in restored }
        }

        let hasLocalLearning = dailyVocabulary.hasStarted || statistics.totalReviews > 0
            || !wordMastery.isEmpty || !letterMastery.isEmpty || !schedule.isEmpty || !letterSchedule.isEmpty
            || !wordMistakes.isEmpty || !earnedAchievements.isEmpty || achievementProgress.bestAnswerCombo > 0
            || !courseEvaluations.isEmpty || !manuallyUnlockedCourseStages.isEmpty || !expressionSchedule.isEmpty
        guard hasLocalLearning else {
            let base = hasIncomingLearning ? entries.filter { !Self.learningBackupKeys.contains($0.key) } : entries
            return base.merging(incoming) { current, _ in current }
        }
        var restored = entries.merging(incoming.filter { !Self.learningBackupKeys.contains($0.key) }) { current, _ in current }
        for (masteryKey, scheduleKey) in [("alef.wordMastery.v1", "alef.wordSrs.v1"), ("alef.mastery.v1", Self.letterScheduleKey)] {
            var knownIDs = Set(backupRecords(entries[masteryKey]).keys).union(backupRecords(entries[scheduleKey]).keys)
            if masteryKey == "alef.wordMastery.v1" {
                let inProgress = dailyVocabulary.groups.filter { $0.hasStarted && !$0.isComplete }
                knownIDs.formUnion(inProgress.flatMap(\.wordIds))
            }
            for key in [masteryKey, scheduleKey] {
                let missing = backupRecords(incoming[key]).filter { !knownIDs.contains($0.key) }
                let merged = backupRecords(entries[key]).merging(missing) { current, _ in current }
                if !missing.isEmpty, let data = try? JSONSerialization.data(withJSONObject: merged, options: .sortedKeys) {
                    restored[key] = data
                }
            }
        }
        for key in [Self.courseEvaluationsKey, Self.expressionScheduleKey] {
            let existing = backupRecords(entries[key])
            let missing = backupRecords(incoming[key]).filter { existing[$0.key] == nil }
            guard !missing.isEmpty else { continue }
            let merged = existing.merging(missing) { current, _ in current }
            if let data = try? JSONSerialization.data(withJSONObject: merged, options: .sortedKeys) {
                restored[key] = data
            }
        }
        if let incomingStagesData = incoming[Self.unlockedCourseStagesKey],
           let incomingStages = try? JSONDecoder().decode([String].self, from: incomingStagesData) {
            let existingStages = manuallyUnlockedCourseStages
            let mergedStages = existingStages.union(incomingStages)
            if mergedStages != existingStages, let data = try? JSONEncoder().encode(Array(mergedStages).sorted()) {
                restored[Self.unlockedCourseStagesKey] = data
            }
        }
        return restored
    }

    func backupChanges(_ backup: [String: Data], mode: BackupRestoreMode = .keepCurrent) -> [String] {
        changedBackupKeys(from: entries, to: backupRestoreEntries(backup, mode: mode)).sorted()
    }

    func backupRecordChanges(_ key: String, restored: Data?) -> (added: Int, replaced: Int, removed: Int)? {
        guard ["alef.wordMastery.v1", "alef.wordSrs.v1", "alef.mastery.v1", Self.letterScheduleKey,
               Self.courseEvaluationsKey, Self.expressionScheduleKey].contains(key) else {
            return nil
        }
        let before = backupRecords(entries[key])
        let after = backupRecords(restored)
        let replaced = before.keys.filter { id in
            guard let current = before[id], let incoming = after[id],
                  let a = try? JSONSerialization.data(withJSONObject: current, options: [.fragmentsAllowed, .sortedKeys]),
                  let b = try? JSONSerialization.data(withJSONObject: incoming, options: [.fragmentsAllowed, .sortedKeys])
            else { return false }
            return a != b
        }.count
        return (after.keys.filter { before[$0] == nil }.count, replaced, before.keys.filter { after[$0] == nil }.count)
    }

    private func backupRecords(_ data: Data?) -> [String: Any] {
        guard let data else { return [:] }
        return (try? JSONSerialization.jsonObject(with: data)) as? [String: Any] ?? [:]
    }

    private func changedBackupKeys(from oldEntries: [String: Data], to newEntries: [String: Data]) -> Set<String> {
        Set(oldEntries.keys).union(newEntries.keys).filter { key in
            guard key != StudySyncMerger.itemVersionsKey else { return false }
            guard let old = oldEntries[key], let new = newEntries[key] else { return true }
            return canonicalJSON(old) != canonicalJSON(new)
        }
    }

    private func canonicalJSON(_ data: Data) -> Data {
        do {
            let value = try JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)
            return try JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed, .sortedKeys])
        } catch {
            return data
        }
    }

    func applyBackup(_ backup: [String: Data], mode: BackupRestoreMode = .keepCurrent) {
        let restored = backupRestoreEntries(backup, mode: mode)
        var affectedKeys = changedBackupKeys(from: entries, to: restored)
        guard !affectedKeys.isEmpty else { return }
        // Restored study records can unlock achievements that were absent from older backups.
        if !affectedKeys.isDisjoint(with: Self.achievementInputKeys) {
            affectedKeys.insert(StudyAchievement.storageKey)
        }
        let previous = entries.filter { affectedKeys.contains($0.key) }
        let absent = affectedKeys.filter { entries[$0] == nil }.sorted()
        saveLocalEntries(restored)
        let appliedLearning = affectedKeys.isDisjoint(with: Self.learningBackupKeys)
            ? nil : entries.filter { Self.learningBackupKeys.contains($0.key) }
        let undo = BackupUndo(previous: previous, absent: absent, applied: entries.filter { affectedKeys.contains($0.key) },
                              appliedLearning: appliedLearning)
        guard let backupData = try? JSONEncoder().encode(undo) else { return }
        restorePoint = undo
        defaults.set(backupData, forKey: Self.restoreKey)
    }

    @discardableResult
    func undoBackup() -> Bool {
        guard let restorePoint, let applied = restorePoint.applied else { return false }
        let affected = Set(restorePoint.previous.keys).union(restorePoint.absent)
        let current = entries.filter { affected.contains($0.key) }
        guard changedBackupKeys(from: current, to: applied).isEmpty else { return false }
        if let appliedLearning = restorePoint.appliedLearning {
            let currentLearning = entries.filter { Self.learningBackupKeys.contains($0.key) }
            guard changedBackupKeys(from: currentLearning, to: appliedLearning).isEmpty else { return false }
        }
        var restored = entries.merging(restorePoint.previous) { _, incoming in incoming }
        for key in restorePoint.absent { restored.removeValue(forKey: key) }
        saveLocalEntries(replacingRetiredWordIds(in: restored))
        self.restorePoint = nil
        defaults.removeObject(forKey: Self.restoreKey)
        return true
    }

    func syncSnapshot() -> [String: Data] {
        entries.filter { !Self.nonSyncedKeys.contains($0.key) }
    }

    func applySyncedEntries(_ synced: [String: Data], updatedAt: Int64, syncDate: Date = .now) {
        applyNormalizedSync(replacingRetiredWordIds(in: synced), updatedAt: updatedAt, syncDate: syncDate)
    }

    func applyNormalizedSync(_ synced: [String: Data], updatedAt: Int64, syncDate: Date) {
        var nextEntries = entries.filter { Self.nonSyncedKeys.contains($0.key) }
        for (key, value) in synced where !Self.nonSyncedKeys.contains(key) {
            nextEntries[key] = value
        }
        if let encodedBackup = try? JSONEncoder().encode(Int64(syncDate.timeIntervalSince1970 * 1_000)) {
            nextEntries[Self.lastBackupAtKey] = encodedBackup
        }
        // Notify the same observers as a local edit, without stamping remote
        // records as new local changes and scheduling a sync loop.
        let changed = Set(entries.keys).union(nextEntries.keys).filter { entries[$0] != nextEntries[$0] }
        for key in changed { readCache.removeValue(forKey: key) }
        entries = nextEntries
        refreshCachedState(changedKeys: changed)
        observeSyncTimestamp(updatedAt)
        save()
    }

    func encodeSyncDocument(entries source: [String: Data], updatedAt: Int64) throws -> Data {
        try Self.makeSyncDocument(entries: source, updatedAt: updatedAt)
    }

    static func makeSyncDocument(entries source: [String: Data], updatedAt: Int64) throws -> Data {
        var document: [String: Any] = [:]
        for (key, data) in source where !Self.nonSyncedKeys.contains(key) {
            document[key] = try JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)
        }
        let date = Date(timeIntervalSince1970: Double(updatedAt) / 1_000)
        return try JSONSerialization.data(withJSONObject: [
            "app": "Alef",
            "version": 1,
            "exportedAt": ISO8601DateFormatter().string(from: date),
            "updatedAt": updatedAt,
            "data": document
        ], options: [.prettyPrinted, .sortedKeys])
    }

    func parseSyncDocument(_ data: Data) throws -> (entries: [String: Data], updatedAt: Int64) {
        let parsed = try Self.readSyncDocument(data)
        return (replacingRetiredWordIds(in: parsed.entries), parsed.updatedAt)
    }

    static func readSyncDocument(_ data: Data) throws -> (entries: [String: Data], updatedAt: Int64) {
        let (parsed, root) = try decodeBackupEntries(data)
        let synced = parsed.filter { !Self.nonSyncedKeys.contains($0.key) }
        guard !synced.isEmpty else { throw BackupError.invalid }
        let updatedAt: Int64
        if let number = root["updatedAt"] as? NSNumber {
            updatedAt = max(0, number.int64Value)
        } else if let exportedAt = root["exportedAt"] as? String,
                  let parsedDate = Self.parseIsoDate(exportedAt) {
            updatedAt = max(0, Int64(parsedDate.timeIntervalSince1970 * 1_000))
        } else {
            updatedAt = 0
        }
        return (synced, updatedAt)
    }

    private static func parseIsoDate(_ raw: String) -> Date? {
        let standard = ISO8601DateFormatter()
        if let date = standard.date(from: raw) { return date }
        let fractional = ISO8601DateFormatter()
        fractional.formatOptions = [.withInternetDateTime, .withFractionalSeconds]
        return fractional.date(from: raw)
    }

    private func save() {
        defaults.set(entries, forKey: Self.storageKey)
    }

    private struct ReviewWrite {
        let scheduleKey: String
        let schedules: [String: ReviewSchedule]
        let ids: Set<String>
        var masteryKey: String?
        var mastery: [String: Mastery] = [:]
    }

    private func update(reviews: [ReviewWrite] = [],
                        _ apply: (inout [String: Data], JSONEncoder) throws -> Void) {
        var updated = entries
        let encoder = JSONEncoder()
        var changedIDs: [String: Set<String>] = [:]
        var encodedValues: [String: Any] = [:]
        do {
            for review in reviews where !review.ids.isEmpty {
                let key = review.scheduleKey
                let old = decodeEntry(key, default: [String: ReviewSchedule]())
                var changed = review.ids.filter { old[$0] != review.schedules[$0] }
                if !changed.isEmpty {
                    updated[key] = try encoder.encode(review.schedules)
                    encodedValues[key] = review.schedules
                }
                if let masteryKey = review.masteryKey {
                    let prior = decodeEntry(masteryKey, default: [String: Mastery]())
                    let levels = review.ids.filter { prior[$0] != review.mastery[$0] }
                    if !levels.isEmpty {
                        changed.formUnion(levels)
                        updated[masteryKey] = try encoder.encode(review.mastery)
                        encodedValues[masteryKey] = review.mastery
                    }
                }
                if !changed.isEmpty { changedIDs[key] = changed }
            }
            try apply(&updated, encoder)
        } catch { return }
        saveLocalEntries(updated, changedReviewIDs: changedIDs, encodedValues: encodedValues)
    }

    private func hasSyncableDifference(from old: [String: Data], to new: [String: Data]) -> Bool {
        let keys = Set(old.keys).union(new.keys).subtracting(Self.nonSyncedKeys)
        return keys.contains { key in
            switch (old[key], new[key]) {
            case let (a?, b?):
                if a == b { return false }
                return canonicalJSON(a) != canonicalJSON(b)
            case (nil, nil): return false
            default: return true
            }
        }
    }

    func observeSyncTimestamp(_ timestamp: Int64) {
        guard timestamp > localUpdatedAt else { return }
        localUpdatedAt = timestamp
        defaults.set(NSNumber(value: timestamp), forKey: Self.localUpdatedAtKey)
    }

    private func saveLocalEntries(_ proposed: [String: Data], changedReviewIDs: [String: Set<String>] = [:],
                                  encodedValues: [String: Any] = [:]) {
        let allKeys = Set(entries.keys).union(proposed.keys)
        let changedKeys = Set(allKeys.filter { entries[$0] != proposed[$0] })
        guard !changedKeys.isEmpty else { return }

        var updated = proposed
        let hasSyncableChanges = !changedKeys.subtracting(Self.nonSyncedKeys).isEmpty
        if hasSyncableChanges && (!changedReviewIDs.isEmpty || hasSyncableDifference(from: entries, to: updated)) {
            let now = Int64(Date.now.timeIntervalSince1970 * 1_000)
            let next = localUpdatedAt < Int64.max ? localUpdatedAt + 1 : localUpdatedAt
            let timestamp = max(now, next)
            StudySyncMerger.stampChanges(from: entries, to: &updated, at: timestamp, changedReviewIDs: changedReviewIDs)
            observeSyncTimestamp(timestamp)
            syncRevision += 1
        }
        for key in changedKeys {
            if let value = encodedValues[key], let data = updated[key] {
                readCache[key] = (data, value)
            } else {
                readCache.removeValue(forKey: key)
            }
        }
        entries = updated
        refreshCachedState(changedKeys: changedKeys)
        save()
    }

    private func replacingRetiredWordIds(in source: [String: Data]) -> [String: Data] {
        Self.normalizedWordIDs(in: source, redirects: wordIDRedirects)
    }

    static func normalizedWordIDs(in source: [String: Data], redirects retiredWordIds: [String: String]) -> [String: Data] {
        guard !retiredWordIds.isEmpty else { return source }
        var result = source
        let decoder = JSONDecoder()
        let encoder = JSONEncoder()

        func replace<Value: Codable & Equatable>(_ key: String, as type: Value.Type, with transform: (Value) -> Value) {
            guard let data = source[key], let value = try? decoder.decode(type, from: data) else { return }
            let updated = transform(value)
            if updated != value, let encoded = try? encoder.encode(updated) { result[key] = encoded }
        }

        func canonical(_ id: String) -> String { retiredWordIds[id] ?? id }
        func unique(_ ids: [String]) -> [String] {
            var seen = Set<String>()
            return ids.map(canonical).filter { seen.insert($0).inserted }
        }

        let reviewKey = "alef.wordSrs.v1"
        let masteryKey = "alef.wordMastery.v1"
        let favoritesKey = "alef.favoriteWords.v1"
        let versionKey = StudySyncMerger.itemVersionsKey
        typealias Versions = [String: [String: Int64]]
        var versions = source[versionKey].flatMap { try? decoder.decode(Versions.self, from: $0) } ?? [:]
        var schedules = source[reviewKey].flatMap { try? decoder.decode([String: ReviewSchedule].self, from: $0) } ?? [:]
        var mastery = source[masteryKey].flatMap { try? decoder.decode([String: Mastery].self, from: $0) } ?? [:]
        let favorites = source[favoritesKey].flatMap { try? decoder.decode([String].self, from: $0) } ?? []
        var selected = Set(favorites)
        var movedReview = false
        var movedFavorite = false
        var movedVersion = false
        for old in retiredWordIds.keys.sorted() {
            let current = canonical(old)
            guard old != current else { continue }
            let priorSchedule = schedules.removeValue(forKey: old)
            let priorLevel = mastery.removeValue(forKey: old)
            let oldStamp = versions[reviewKey]?.removeValue(forKey: old)
            let currentStamp = versions[reviewKey]?[current]
            if priorSchedule != nil || priorLevel != nil || oldStamp != nil {
                movedReview = true
                // Treat a version with no value as a deletion. Never resurrect a
                // retired spelling in preference to a newer edit of the same word.
                let oldDate = priorSchedule?.lastChangeDate ?? .distantPast
                let currentDate = schedules[current]?.lastChangeDate ?? .distantPast
                let takeOld: Bool
                if oldStamp != currentStamp {
                    takeOld = (oldStamp ?? -1) > (currentStamp ?? -1)
                } else if oldDate != currentDate {
                    takeOld = oldDate > currentDate
                } else {
                    takeOld = oldStamp == nil && (mastery[current] == nil
                        || priorLevel == .mastered && mastery[current] != .mastered)
                }
                if takeOld {
                    schedules[current] = priorSchedule
                    mastery[current] = oldStamp == nil ? (priorLevel ?? mastery[current]) : priorLevel
                } else if currentStamp == nil, mastery[current] == nil {
                    // Older backups may store a schedule and its mastery under
                    // different spellings. Preserve both halves in that case.
                    mastery[current] = priorLevel
                }
                if let oldStamp {
                    versions[reviewKey, default: [:]][current] = max(oldStamp, currentStamp ?? 0)
                    movedVersion = true
                }
            }

            let oldFavorite = selected.remove(old) != nil
            let prior = versions[favoritesKey]?.removeValue(forKey: old)
            let existing = versions[favoritesKey]?[current]
            if oldFavorite || prior != nil {
                movedFavorite = true
                if prior == nil && existing == nil || (prior ?? -1) > (existing ?? -1) {
                    if oldFavorite { selected.insert(current) } else { selected.remove(current) }
                } else if prior == existing && !oldFavorite {
                    selected.remove(current)
                }
                if let prior {
                    versions[favoritesKey, default: [:]][current] = max(prior, existing ?? 0)
                    movedVersion = true
                }
            }
        }
        if movedVersion { result[versionKey] = try? encoder.encode(versions) }
        if movedReview {
            if source[reviewKey] != nil { result[reviewKey] = try? encoder.encode(schedules) }
            if source[masteryKey] != nil { result[masteryKey] = try? encoder.encode(mastery) }
        }
        if movedFavorite, source[favoritesKey] != nil {
            result[favoritesKey] = try? encoder.encode(unique(favorites).filter(selected.contains))
        }
        replace(StudyReviewBatch.storageKey, as: StudyReviewBatch.self) { batch in
            batch.kind == .letters || batch.kind == .expressions ? batch : StudyReviewBatch(kind: batch.kind, itemIDs: unique(batch.itemIDs))
        }
        replace(StudyWordMistake.storageKey, as: [StudyWordMistake].self) { stored in
            guard stored.contains(where: { retiredWordIds[$0.wordID] != nil }) else { return stored }
            var merged: [StudyWordMistake] = []
            for item in stored {
                let id = canonical(item.wordID)
                if let index = merged.firstIndex(where: { $0.wordID == id && $0.kind == item.kind }) {
                    merged[index].count = max(merged[index].count, item.count)
                    merged[index].lastMissedAt = max(merged[index].lastMissedAt, item.lastMissedAt)
                } else {
                    merged.append(StudyWordMistake(wordID: id, kind: item.kind, count: item.count, lastMissedAt: item.lastMissedAt))
                }
            }
            return merged
        }
        replace(DailyVocabularyPlan.storageKey, as: DailyVocabularyPlan.self) { plan in
            guard plan.isValid else { return plan }
            var updated = plan
            if let history = plan.completedThrough {
                updated.completedThrough = Dictionary(history.map { (canonical($0.key), $0.value) }, uniquingKeysWith: max)
            }
            var origins: [String: String] = [:]
            let retained = DailyVocabularyGroup.nonOverlapping(plan.groups, canonical: canonical)
            for (source, group) in retained where group.hasStarted && !group.isComplete {
                origins[group.id] = plan.carriedFrom?[plan.groups[source].id]
            }
            updated.groups = retained.map(\.group)
            updated.carriedFrom = origins.isEmpty ? nil : origins
            return updated
        }
        return result
    }

    private func refreshCachedState(changedKeys: Set<String>?) {
        func touches(_ keys: String...) -> Bool {
            guard let changedKeys else { return true }
            return keys.contains(where: changedKeys.contains)
        }

        if touches(Self.appLanguageKey) {
            StudyLocalizationStore.shared.setLanguage(decodeEntry(Self.appLanguageKey, default: StudyAppLanguage.system))
        }
        if touches(Self.appearanceKey, Self.themeKey) {
            let resolvedTheme: StudyTheme = switch appearanceOverride {
            case .system: .system
            case .white: .white
            case .manual: decodeEntry(Self.themeKey, default: .system)
            }
            if cachedTheme != resolvedTheme { cachedTheme = resolvedTheme }
        }
        if touches("alef.mastery.v1") {
            let val: [String: Mastery] = decodeEntry("alef.mastery.v1", default: [:])
            if cachedLetterMastery != val { cachedLetterMastery = val }
        }
        if touches(Self.letterScheduleKey) {
            let val: [String: ReviewSchedule] = decodeEntry(Self.letterScheduleKey, default: [:])
            if cachedLetterSchedule != val { cachedLetterSchedule = val }
        }
        if touches("alef.wordMastery.v1") {
            let val: [String: Mastery] = decodeEntry("alef.wordMastery.v1", default: [:])
            if cachedWordMastery != val { cachedWordMastery = val }
        }
        if touches("alef.wordSrs.v1") {
            let val: [String: ReviewSchedule] = decodeEntry("alef.wordSrs.v1", default: [:])
            if cachedSchedule != val { cachedSchedule = val }
        }
        if touches("alef.favoriteWords.v1") {
            let val: [String] = decodeEntry("alef.favoriteWords.v1", default: [])
            if cachedFavorites != val { cachedFavorites = val }
        }
        if touches("alef.studyStats.v1") {
            let val: StudyStatistics = decodeEntry("alef.studyStats.v1", default: StudyStatistics())
            if cachedStatistics != val { cachedStatistics = val }
        }
        if touches(DailyVocabularyPlan.storageKey) {
            let decoded = decodeEntry(DailyVocabularyPlan.storageKey, default: DailyVocabularyPlan())
            let val = decoded.isValid ? decoded : DailyVocabularyPlan()
            if cachedDailyVocabulary != val { cachedDailyVocabulary = val }
        }
        if touches(Self.lastBackupAtKey) {
            let val: Int64? = entries[Self.lastBackupAtKey].flatMap { try? JSONDecoder().decode(Int64.self, from: $0) }
            if cachedLastBackupAt != val { cachedLastBackupAt = val }
        }
        if touches("alef.speechRate.v1") {
            let val: Double = decodeEntry("alef.speechRate.v1", default: 1)
            if cachedSpeechRate != val { cachedSpeechRate = val }
        }
        if touches("alef.native.feedback.v1") {
            let val: Bool = decodeEntry("alef.native.feedback.v1", default: true)
            if cachedFeedbackEnabled != val { cachedFeedbackEnabled = val }
        }
        if touches("alef.native.haptics.v1") {
            let val: Bool = decodeEntry("alef.native.haptics.v1", default: true)
            if cachedHapticsEnabled != val { cachedHapticsEnabled = val }
        }
        if touches("alef.native.recordings.v1") {
            let val: Bool = decodeEntry("alef.native.recordings.v1", default: true)
            if cachedPrefersRecordings != val { cachedPrefersRecordings = val }
        }
        if touches("alef.order.v1") {
            let val = decodeEntry("alef.order.v1", default: "rtl") == "rtl"
            if cachedAlphabetFromRight != val { cachedAlphabetFromRight = val }
        }
        if touches(ReminderPreferences.storageKey) {
            let stored = decodeEntry(ReminderPreferences.storageKey, default: ReminderPreferences())
            let val = stored.isValid ? stored : ReminderPreferences()
            if cachedReminderPreferences != val { cachedReminderPreferences = val }
        }
        if touches(StudyWordMistake.storageKey) {
            let val: [StudyWordMistake] = decodeEntry(StudyWordMistake.storageKey, default: [])
            if cachedWordMistakes != val { cachedWordMistakes = val }
        }
        if touches(StudyReviewBatch.storageKey) {
            let val: StudyReviewBatch? = decodeEntry(StudyReviewBatch.storageKey, default: nil)
            if cachedReviewBatch != val { cachedReviewBatch = val }
        }

        if let changedKeys {
            for key in changedKeys {
                switch key {
                case "alef.activeView.v1": activeViewVersion &+= 1
                case "alef.selectedLetterId.v1": selectedLetterVersion &+= 1
                case "alef.displayConfig.v1": displayConfigVersion &+= 1
                case "alef.wordsState.v1": wordsStateVersion &+= 1
                case "alef.flashcardState.v1": flashcardStateVersion &+= 1
                case "alef.native.phraseFavorites.v1": phraseFavoritesVersion &+= 1
                case Self.expressionScheduleKey: expressionScheduleVersion &+= 1
                case Self.courseEvaluationsKey: courseEvaluationsVersion &+= 1
                case Self.pinnedWordPacksKey: pinnedWordPacksVersion &+= 1
                case Self.appearanceKey, Self.themeKey, "alef.mastery.v1", Self.letterScheduleKey,
                     "alef.wordMastery.v1", "alef.wordSrs.v1", "alef.favoriteWords.v1",
                     "alef.studyStats.v1", DailyVocabularyPlan.storageKey, Self.lastBackupAtKey,
                     "alef.speechRate.v1", "alef.native.feedback.v1", "alef.native.haptics.v1",
                     "alef.native.recordings.v1", "alef.order.v1", ReminderPreferences.storageKey,
                     StudyWordMistake.storageKey, StudyReviewBatch.storageKey, StudyAchievement.storageKey,
                     Self.bestAnswerComboKey, StudySyncMerger.itemVersionsKey:
                    break
                default:
                    otherKeyVersion &+= 1
                }
            }
        }

        if touches(StudyAchievement.storageKey)
            || changedKeys?.isDisjoint(with: Self.achievementInputKeys) == false {
            var measured = achievementProgress
            if touches("alef.mastery.v1") {
                measured.masteredLetters = cachedLetterMastery.lazy.filter {
                    $0.value == .mastered && self.letterIDs.contains($0.key)
                }.count
            }
            if touches("alef.wordMastery.v1") {
                measured.masteredWords = cachedWordMastery.lazy.filter {
                    $0.value == .mastered && self.wordIDs.contains($0.key)
                }.count
            }
            measured.practiceCount = cachedStatistics.totalReviews
            // A stored streak can qualify even if it has ended by the time the app is updated.
            measured.streakDays = cachedStatistics.streakDays
            measured.completedVocabularyGroups = cachedDailyVocabulary.completedCount
            if touches(Self.bestAnswerComboKey) {
                measured.bestAnswerCombo = max(0, decodeEntry(Self.bestAnswerComboKey, default: 0))
            }
            if achievementProgress != measured { achievementProgress = measured }
            unlockAchievements(using: measured)
        }
    }

    private func unlockAchievements(using measured: StudyAchievementProgress) {
        let key = StudyAchievement.storageKey
        let stored = decodeEntry(key, default: [String]())
        var unlocked = Set(stored)
        for achievement in StudyAchievement.allCases where measured.value(for: achievement) >= achievement.goal {
            unlocked.insert(achievement.rawValue)
        }
        let known = Set(unlocked.compactMap(StudyAchievement.init(rawValue:)))
        if earnedAchievements != known { earnedAchievements = known }
        if unlocked.count > stored.count, let data = try? JSONEncoder().encode(unlocked.sorted()) {
            entries[key] = data
        }
    }

    private static func validateBackupEntry(_ key: String, data: Data) throws {
        let decoder = JSONDecoder()
        switch key {
        case "alef.mastery.v1", "alef.wordMastery.v1":
            _ = try decoder.decode([String: Mastery].self, from: data)
        case "alef.favoriteWords.v1", "alef.native.phraseFavorites.v1":
            _ = try decoder.decode([String].self, from: data)
        case "alef.wordSrs.v1", Self.letterScheduleKey, Self.expressionScheduleKey:
            let dates = try decoder.decode([String: ReviewSchedule].self, from: data)
            guard dates.values.allSatisfy(\.isValid) else { throw BackupError.invalid }
        case ReminderPreferences.storageKey:
            guard try decoder.decode(ReminderPreferences.self, from: data).isValid else { throw BackupError.invalid }
        case DailyVocabularyPlan.storageKey:
            guard try decoder.decode(DailyVocabularyPlan.self, from: data).isValid else { throw BackupError.invalid }
        case StudyWordMistake.storageKey:
            let mistakes = try decoder.decode([StudyWordMistake].self, from: data)
            guard mistakes.allSatisfy({ !$0.wordID.isEmpty && $0.count > 0 }),
                  Set(mistakes.map(\.id)).count == mistakes.count else { throw BackupError.invalid }
        case StudyReviewBatch.storageKey:
            guard try decoder.decode(StudyReviewBatch.self, from: data).isValid else { throw BackupError.invalid }
        case StudyAchievement.storageKey:
            let ids = try decoder.decode([String].self, from: data)
            guard ids.allSatisfy({ !$0.isEmpty }), Set(ids).count == ids.count else { throw BackupError.invalid }
        case Self.bestAnswerComboKey:
            guard try decoder.decode(Int.self, from: data) >= 0 else { throw BackupError.invalid }
        case "alef.studyStats.v1":
            let stats = try decoder.decode(StudyStatistics.self, from: data)
            guard stats.isValid else { throw BackupError.invalid }
        case Self.themeKey, Self.dayThemeKey:
            let theme = try decoder.decode(StudyTheme.self, from: data)
            guard theme != .system, theme != .white else { throw BackupError.invalid }
        case Self.appearanceKey:
            _ = try decoder.decode(AppearanceOverride.self, from: data)
        case "alef.speechRate.v1":
            let rate = try decoder.decode(Double.self, from: data)
            guard (0.5...1.5).contains(rate) else { throw BackupError.invalid }
        case "alef.order.v1":
            let order = try decoder.decode(String.self, from: data)
            guard ["rtl", "ltr"].contains(order) else { throw BackupError.invalid }
        case "alef.native.feedback.v1", "alef.native.recordings.v1", "alef.native.haptics.v1":
            _ = try decoder.decode(Bool.self, from: data)
        case StudySyncMerger.itemVersionsKey:
            let versions = try decoder.decode([String: [String: Int64]].self, from: data)
            guard versions.values.allSatisfy({ $0.values.allSatisfy { $0 >= 0 } }) else { throw BackupError.invalid }
        case Self.lastBackupAtKey:
            let timestamp = try decoder.decode(Int64.self, from: data)
            guard timestamp >= 0 else { throw BackupError.invalid }
        case "alef.displayConfig.v1":
            _ = try decoder.decode([String: Bool].self, from: data)
        case Self.courseEvaluationsKey:
            let evaluations = try decoder.decode([String: CourseLessonEvaluation].self, from: data)
            guard evaluations.keys.allSatisfy({ !$0.isEmpty }) else { throw BackupError.invalid }
        case Self.unlockedCourseStagesKey, Self.pinnedWordPacksKey:
            let items = try decoder.decode([String].self, from: data)
            guard items.allSatisfy({ !$0.isEmpty }), Set(items).count == items.count else { throw BackupError.invalid }
        case Self.activeCourseStageKey, Self.dailyVocabularyPackKey:
            _ = try decoder.decode(String.self, from: data)
        case Self.appLanguageKey:
            _ = try decoder.decode(StudyAppLanguage.self, from: data)
        case Self.userProfileKey:
            _ = try decoder.decode(StudyUserProfile.self, from: data)
        default:
            break
        }
    }

    private enum BackupError: LocalizedError {
        case invalid
        var errorDescription: String? { studyL10n("此文件不是有效的 Alef 备份。") }
    }
}

struct StudyUserProfile: Codable, Equatable {
    var nickname: String = "Alef 学习者"
    var avatarIcon: String = "א"
    var avatarGradientID: String = "ocean"
    var usesCustomPhoto: Bool = false
    var photoRevision: Int = 0

    static let presetIcons: [String] = [
        "א", "ש", "ל", "ח",
        "🦉", "🦊", "🌿", "☕",
        "🧭", "✨", "🐪", "🌅"
    ]
}

enum StudyUserAvatarStore {
    private static let filename = "alef-user-avatar.jpg"
    private static let cacheLock = NSLock()
    private static var cachedImage: (revision: Int, image: UIImage?)?

    static var fileURL: URL? {
        FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)
            .first?
            .appendingPathComponent("Alef", isDirectory: true)
            .appendingPathComponent(filename)
    }

    static func loadImage(revision: Int = 0) -> UIImage? {
        cacheLock.lock()
        if let cached = cachedImage, cached.revision == revision {
            cacheLock.unlock()
            return cached.image
        }
        cacheLock.unlock()

        let loaded: UIImage?
        if let url = fileURL, let data = try? Data(contentsOf: url) {
            loaded = UIImage(data: data)
        } else {
            loaded = nil
        }

        cacheLock.lock()
        cachedImage = (revision, loaded)
        cacheLock.unlock()
        return loaded
    }

    @discardableResult
    static func saveImageData(_ rawData: Data) -> Bool {
        guard let source = UIImage(data: rawData), let url = fileURL else { return false }
        let prepared = squareDownsampled(source, side: 256)
        guard let jpeg = prepared.jpegData(compressionQuality: 0.85) else { return false }
        do {
            try FileManager.default.createDirectory(at: url.deletingLastPathComponent(),
                                                    withIntermediateDirectories: true)
            try jpeg.write(to: url, options: .atomic)
            cacheLock.lock()
            cachedImage = nil
            cacheLock.unlock()
            return true
        } catch {
            return false
        }
    }

    static func removeImage() {
        cacheLock.lock()
        cachedImage = nil
        cacheLock.unlock()
        guard let url = fileURL else { return }
        try? FileManager.default.removeItem(at: url)
    }

    private static func squareDownsampled(_ image: UIImage, side: CGFloat) -> UIImage {
        let size = image.size
        guard size.width > 0, size.height > 0 else { return image }
        let scale = max(side / size.width, side / size.height)
        let drawSize = CGSize(width: size.width * scale, height: size.height * scale)
        let origin = CGPoint(x: (side - drawSize.width) / 2, y: (side - drawSize.height) / 2)
        let format = UIGraphicsImageRendererFormat()
        format.scale = 1
        let renderer = UIGraphicsImageRenderer(size: CGSize(width: side, height: side), format: format)
        return renderer.image { _ in
            image.draw(in: CGRect(origin: origin, size: drawSize))
        }
    }
}

extension StudyProgress {
    var userProfile: StudyUserProfile {
        get { read(Self.userProfileKey, default: StudyUserProfile()) }
        set { write(newValue, for: Self.userProfileKey) }
    }

    var recentGlobalSearches: [String] {
        read(Self.recentGlobalSearchesKey, default: [String]())
    }

    func recordGlobalSearch(_ query: String) {
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        guard !trimmed.isEmpty else { return }
        var list = recentGlobalSearches.filter { $0.caseInsensitiveCompare(trimmed) != .orderedSame }
        list.insert(trimmed, at: 0)
        if list.count > 8 { list = Array(list.prefix(8)) }
        write(list, for: Self.recentGlobalSearchesKey)
    }

    func clearGlobalSearches() {
        write([String](), for: Self.recentGlobalSearchesKey)
    }

    var appLanguage: StudyAppLanguage {
        get { read(Self.appLanguageKey, default: StudyAppLanguage.system) }
        set { write(newValue, for: Self.appLanguageKey) }
    }
}

final class StudyLocalizationStore {
    static let shared = StudyLocalizationStore()
    private let lock = NSLock()
    private var language: StudyAppLanguage = .system
    private var bundles: [String: Bundle] = [:]

    func setLanguage(_ language: StudyAppLanguage) {
        lock.lock()
        self.language = language
        lock.unlock()
    }

    var currentLanguage: StudyAppLanguage {
        lock.lock()
        defer { lock.unlock() }
        return language
    }

    func string(forKey key: String) -> String {
        let code: String
        lock.lock()
        code = language.resolvedCode
        let cached = bundles[code]
        lock.unlock()

        let bundle: Bundle
        if let cached {
            bundle = cached
        } else if let path = Bundle.main.path(forResource: code, ofType: "lproj"),
                  let loaded = Bundle(path: path) {
            lock.lock()
            bundles[code] = loaded
            lock.unlock()
            bundle = loaded
        } else {
            bundle = Bundle.main
        }
        return bundle.localizedString(forKey: key, value: key, table: nil)
    }

    func format(_ key: String, arguments: [CVarArg]) -> String {
        let template = string(forKey: key)
        guard !arguments.isEmpty else { return template }
        return String(format: template, locale: currentLanguage.locale, arguments: arguments)
    }
}

func studyL10n(_ key: String) -> String {
    StudyLocalizationStore.shared.string(forKey: key)
}

func studyL10n(_ key: String, _ args: CVarArg...) -> String {
    StudyLocalizationStore.shared.format(key, arguments: args)
}

enum StudyAppLanguage: String, CaseIterable, Identifiable, Codable {
    case system
    case zhHans = "zh-Hans"
    case en

    var id: String { rawValue }

    var title: String {
        switch self {
        case .system: "跟随系统"
        case .zhHans: "简体中文"
        case .en: "English"
        }
    }

    var resolvedCode: String {
        switch self {
        case .zhHans: return "zh-Hans"
        case .en: return "en"
        case .system:
            let preferred = Locale.preferredLanguages.first?.lowercased() ?? "zh-hans"
            if preferred.hasPrefix("en") { return "en" }
            return "zh-Hans"
        }
    }

    var locale: Locale {
        switch self {
        case .system: .autoupdatingCurrent
        case .zhHans: Locale(identifier: "zh-Hans")
        case .en: Locale(identifier: "en")
        }
    }
}
