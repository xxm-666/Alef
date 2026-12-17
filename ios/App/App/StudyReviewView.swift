import SwiftUI

enum StudyPracticeRoute: Hashable {
    case reviewOverview
    case reviewBatch(StudyReviewBatch)
}

struct StudyTodayReviewEntry: View {
    @Environment(StudyProgress.self) private var progress
    let overview: StudyReviewOverview
    let startReview: () -> Void

    var body: some View {
        Group {
            if let batch = overview.availableBatch {
                VStack(alignment: .leading, spacing: 8) {
                    Button(action: startReview) {
                        StudyHeroCard {
                            HStack(alignment: .top) {
                                VStack(alignment: .leading, spacing: 4) {
                                    Text(LocalizedStringKey(overview.savedBatch == nil ? "今日复习" : "继续复习"))
                                        .font(.title3.weight(.bold))
                                    HStack(spacing: 4) {
                                        Text(LocalizedStringKey(batch.kind.title))
                                        Text("·")
                                        Text("\(batch.itemIDs.count) 题")
                                    }
                                    .font(.caption)
                                    .foregroundStyle(Color.white.opacity(0.88))
                                }
                                Spacer(minLength: 8)
                                Image(systemName: "bolt.circle.fill")
                                    .font(.title)
                                    .foregroundStyle(Color.white.opacity(0.92))
                                    .accessibilityHidden(true)
                            }
                            HStack(spacing: 6) {
                                Image(systemName: "play.fill")
                                    .font(.caption.weight(.bold))
                                Text(LocalizedStringKey(overview.savedBatch == nil ? "开始本组复习" : "继续本组复习"))
                                    .font(.subheadline.weight(.bold))
                            }
                            .foregroundStyle(progress.theme.primaryButton)
                            .frame(maxWidth: .infinity, minHeight: 44)
                            .background(Color.white, in: Capsule())
                        }
                    }
                    .buttonStyle(.plain)

                    NavigationLink(value: StudyPracticeRoute.reviewOverview) {
                        Label("查看复习明细", systemImage: "list.bullet")
                            .font(.subheadline.weight(.semibold))
                            .frame(minHeight: 44)
                    }
                }
            } else {
                NavigationLink(value: StudyPracticeRoute.reviewOverview) {
                    StudyCard(padding: 12) {
                        StudyRow(key: "今日复习", symbol: "calendar.badge.checkmark", subtitle: overview.summaryKey,
                                 badgeColors: [progress.theme.success, progress.theme.accent])
                    }
                }
                .buttonStyle(.plain)
            }
        }
    }
}

struct StudyReviewOverview {
    let words: [StudyWord]
    let letters: [StudyLetter]
    let expressions: [StudyCourseExpression]
    let completed: Int
    let nextReview: Date?
    let savedBatch: StudyReviewBatch?
    let nextBatch: StudyReviewBatch?

    init(content: StudyContent, progress: StudyProgress, at date: Date, calendar: Calendar = .current) {
        let wordSchedule = progress.schedule
        let letterSchedule = progress.letterSchedule
        let dueWords = content.dueWords(in: progress, at: date)
        let dueLetters = content.dueLetters(in: progress, at: date)
        words = dueWords
        letters = dueLetters

        let scheduledExpressions = content.scheduledExpressions(in: progress)
        let dueExpressions = scheduledExpressions.filter { $0.1.isDue(at: date) }.sorted {
            ($0.1.nextReviewAt, $0.0.id) < ($1.1.nextReviewAt, $1.0.id)
        }
        expressions = dueExpressions.map { $0.0 }

        let reviews = content.uniqueWords.compactMap { wordSchedule[$0.studyID] }
            + content.letters.compactMap { letterSchedule[$0.id] }
            + scheduledExpressions.map { $0.1 }
        completed = reviews.filter { schedule in
            schedule.lastReview.map { calendar.isDate($0.date, inSameDayAs: date) } ?? false
        }.count
        nextReview = reviews.map(\.reviewDate).filter { $0 > date }.min()

        let spellingIDs = Set(progress.wordMistakes.lazy.filter { $0.kind == .spelling }.map(\.wordID))
        func kind(for word: StudyWord) -> StudyReviewBatch.Kind {
            spellingIDs.contains(word.studyID) ? .spelling : .meaning
        }
        let dueLetterIDs = Set(dueLetters.map(\.id))
        let dueWordIDs = Set(dueWords.map(\.id))
        if let batch = progress.reviewBatch, batch.isValid {
            let dueIDs: Set<String> = switch batch.kind {
            case .letters: dueLetterIDs
            case .expressions: Set(expressions.map(\.id))
            case .meaning, .spelling: dueWordIDs
            }
            savedBatch = batch.remaining(in: dueIDs)
        } else {
            savedBatch = nil
        }

        let firstWordDate = dueWords.first.flatMap { wordSchedule[$0.studyID]?.reviewDate }
        let firstLetterDate = dueLetters.first.flatMap { letterSchedule[$0.id]?.reviewDate }
        if let first = dueExpressions.first, first.1.reviewDate <= min(firstWordDate ?? .distantFuture, firstLetterDate ?? .distantFuture) {
            nextBatch = StudyReviewBatch(kind: .expressions, itemIDs: expressions.prefix(StudyReviewBatch.limit).map(\.id))
        } else if let firstLetterDate, firstLetterDate < (firstWordDate ?? .distantFuture) {
            nextBatch = StudyReviewBatch(kind: .letters, itemIDs: dueLetters.prefix(StudyReviewBatch.limit).map(\.id))
        } else if let firstWord = dueWords.first {
            let batchKind = kind(for: firstWord)
            let candidates = dueWords.lazy.filter { kind(for: $0) == batchKind }
            nextBatch = StudyReviewBatch(kind: batchKind, itemIDs: candidates.prefix(StudyReviewBatch.limit).map(\.id))
        } else {
            nextBatch = nil
        }
    }

    var dueCount: Int { words.count + letters.count + expressions.count }
    var hasDueItems: Bool { dueCount > 0 }
    var summary: String { studyL10n("剩余 %lld 项 · 今日已复习 %lld 项", dueCount, completed) }
    var summaryKey: LocalizedStringKey { "剩余 \(dueCount) 项 · 今日已复习 \(completed) 项" }
    var availableBatch: StudyReviewBatch? { savedBatch ?? nextBatch }

    static func startBatch(content: StudyContent, progress: StudyProgress, at date: Date = .now) -> StudyReviewBatch? {
        // Recheck due items when the learner opens a review, using the same path for every entry point.
        let current = StudyReviewOverview(content: content, progress: progress, at: date)
        guard let batch = current.availableBatch else { return nil }
        progress.beginReviewBatch(batch)
        return batch
    }
}

struct StudyTodayReviewView: View {
    @Environment(StudyProgress.self) private var progress
    let content: StudyContent
    let startReview: () -> Void

    var body: some View {
        TimelineView(.periodic(from: .now, by: 60)) { timeline in
            let overview = StudyReviewOverview(content: content, progress: progress, at: timeline.date)
            StudyPage {
                StudyCard {
                    StudySectionTitle(overview.summary)
                    Text("到期单词 \(overview.words.count) · 到期字母 \(overview.letters.count)")
                        .font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                    if !overview.expressions.isEmpty {
                        Text(studyL10n("到期课程表达 %lld", overview.expressions.count))
                            .font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                    }
                    if let batch = overview.availableBatch {
                        Button(action: startReview) {
                            Label(LocalizedStringKey(overview.savedBatch == nil ? "开始一组" : "继续这一组"),
                                  systemImage: "play.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(learningAction: true))
                        Text(studyL10n("%@ · %lld 题", batch.kind.title, batch.itemIDs.count))
                            .font(.footnote).foregroundStyle(progress.theme.mutedInk)
                    } else {
                        Text("当前没有到期项目。").font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                    }
                }
                NavigationLink {
                    StudyMistakeBookView(content: content)
                } label: {
                    StudyCard(padding: 10) {
                        StudyRow(title: "错题本", symbol: "arrow.counterclockwise",
                                 value: studyL10n("%lld 项", progress.wordMistakes.count))
                    }
                }
                .buttonStyle(.plain)
                if overview.hasDueItems {
                    StudyCard {
                        DisclosureGroup("到期明细") {
                            LazyVStack(alignment: .leading, spacing: 0) {
                                ForEach(overview.expressions) { expression in
                                    StudyRow(title: expression.item.hebrew, symbol: "text.bubble",
                                             subtitle: expression.item.meaningZh)
                                }
                                ForEach(overview.words) { word in
                                    NavigationLink {
                                        WordDetailView(word: word, content: content)
                                    } label: {
                                        StudyRow(title: word.hebrew, symbol: "character.book.closed.he", subtitle: word.meaningZh)
                                    }
                                    .buttonStyle(.plain)
                                }
                                ForEach(overview.letters) { letter in
                                    NavigationLink {
                                        LetterStudyView(letter: letter, content: content)
                                    } label: {
                                        StudyRow(title: letter.hebrew, symbol: "character.he", subtitle: letter.studyName)
                                    }
                                    .buttonStyle(.plain)
                                }
                            }
                        }
                        .frame(minHeight: 44)
                    }
                }
            }
        }
        .studyDetail("今日复习", showsTabBar: true)
    }
}

struct StudyReviewBatchView: View {
    @Environment(StudyProgress.self) private var progress
    let content: StudyContent
    let batch: StudyReviewBatch

    var body: some View {
        if batch.kind == .expressions {
            let cards = batch.itemIDs.compactMap { content.reviewExpression($0, in: progress) }
            StudyExpressionReviewView(expressions: cards)
        } else if batch.kind == .letters {
            let letters = batch.itemIDs.compactMap { id in content.letters.first { $0.id == id } }
            LetterReviewView(letters: letters, allLetters: content.letters)
        } else {
            let words = batch.itemIDs.compactMap { content.word(for: $0) }
            WordReviewView(content: content, words: words, kind: batch.kind == .spelling ? .spelling : .meaning)
        }
    }
}

private struct StudyExpressionReviewView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @Environment(\.dismiss) private var dismiss
    @State private var audioScope = UUID()
    @State private var position = 0
    @State private var revealed = false
    @State private var questionSchedule: ReviewSchedule?
    let expressions: [StudyCourseExpression]

    var body: some View {
        StudyPage(audioScope: audioScope) {
            if expressions.indices.contains(position) {
                let card = expressions[position]
                ProgressView(value: Double(position + 1), total: Double(expressions.count))
                    .accessibilityLabel("\(position + 1) / \(expressions.count)")
                StudyCard(highlighted: true, spacing: 16) {
                    Text("\(card.stageCode) · \(card.lessonTitle)")
                        .font(.caption).foregroundStyle(progress.theme.mutedInk)
                    Text(card.item.meaningZh)
                        .font(.title2.bold()).foregroundStyle(progress.theme.ink)
                    if revealed {
                        HebrewText(text: progress.showNiqqud ? card.item.hebrew : card.item.unpointed, size: 28)
                            .frame(maxWidth: .infinity)
                        if !card.item.transliteration.isEmpty {
                            Text(card.item.transliteration).font(.subheadline)
                        }
                    } else {
                        Text("先用希伯来语说一遍，再核对表达。").font(.subheadline)
                    }
                    PronunciationButton(hebrew: card.item.hebrew,
                        recordingKey: CourseRecordingField.activeVocab.key(owner: card.lessonID, index: card.index,
                                                                          text: card.item.hebrew))
                }
                if revealed {
                    LazyVGrid(columns: [GridItem(.adaptive(minimum: 135))], spacing: 10) {
                        ForEach(ReviewGrade.allCases) { grade in
                            Button {
                                guard revealed, expressions.indices.contains(position),
                                      expressions[position].id == card.id else { return }
                                audio.stop(scope: audioScope)
                                _ = progress.submitDueReview(card.reviewID, kind: card.reviewKind,
                                                             expected: questionSchedule, grade: grade)
                                revealed = false
                                position += 1
                            } label: {
                                Label(grade.title, systemImage: grade.symbol)
                                    .frame(maxWidth: .infinity)
                            }
                            .buttonStyle(StudyButtonStyle(selected: grade == .good))
                        }
                    }
                } else {
                    Button { revealed = true } label: {
                        Label("核对表达", systemImage: "eye").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle(learningAction: true))
                }
            } else {
                StudyCard {
                    Label("本组表达复习完成", systemImage: "checkmark.circle.fill").font(.headline)
                    Button("完成") { dismiss() }.buttonStyle(StudyButtonStyle(prominent: true))
                }
            }
        }
        .onChange(of: position, initial: true) { _, index in
            var next = index
            while expressions.indices.contains(next), expressions[next].schedule(in: progress)?.isDue != true {
                next += 1
            }
            questionSchedule = expressions.indices.contains(next) ? expressions[next].schedule(in: progress) : nil
            if next != index { position = next }
        }
        .studyDetail("课程表达", showsTabBar: false)
    }
}

private struct StudyMistakeBookView: View {
    @Environment(StudyProgress.self) private var progress
    let content: StudyContent
    @State private var kind = StudyWordMistakeKind.meaning

    private var visibleMistakes: [StudyWordMistake] {
        var matches: [StudyWordMistake] = []
        for mistake in progress.wordMistakes where mistake.kind == kind {
            guard content.word(for: mistake.wordID) != nil else { continue }
            matches.append(mistake)
        }
        matches.sort { lhs, rhs in
            if lhs.count != rhs.count { return lhs.count > rhs.count }
            return lhs.lastMissedAt > rhs.lastMissedAt
        }
        return matches
    }

    var body: some View {
        let mistakes = visibleMistakes
        StudyPage {
            StudySegments(title: "错题类型", options: StudyWordMistakeKind.allCases.map { ($0, $0.title) },
                          selection: $kind)
            if mistakes.isEmpty {
                ContentUnavailableView(studyL10n("暂无%@错题", kind.title), systemImage: "checkmark.circle")
            } else {
                NavigationLink {
                    WordQuizView(content: content, words: mistakes.prefix(StudyReviewBatch.limit).compactMap { content.word(for: $0.wordID) },
                                 kind: kind == .spelling ? .spelling : .meaning, mistakePractice: true)
                } label: {
                    StudyRow(title: "练习这些错题", symbol: "play.fill",
                             subtitle: studyL10n("最多 %lld 题 · 优先练常错的词", StudyReviewBatch.limit), emphasized: true)
                }
                .buttonStyle(.plain)
                Text("下一次正式复习答对同类题后，词条会移出错题本。")
                    .font(.footnote).foregroundStyle(progress.theme.mutedInk)
                LazyVStack(alignment: .leading, spacing: 0) {
                    ForEach(mistakes) { mistake in
                        if let word = content.word(for: mistake.wordID) {
                            NavigationLink {
                                WordDetailView(word: word, content: content)
                            } label: {
                                StudyRow(title: word.hebrew, symbol: "character.book.closed.he",
                                     subtitle: studyL10n("%@ · 上次答错 %@", word.meaningZh, mistake.lastMissedAt.formatted(.dateTime.month().day().locale(progress.appLanguage.locale))),
                                         value: studyL10n("错 %lld 次", mistake.count))
                            }
                            .buttonStyle(.plain)
                            Divider()
                        }
                    }
                }
            }
        }
        .studyDetail("错题本", showsTabBar: true)
        .onAppear {
            if mistakes.isEmpty && progress.wordMistakes.contains(where: { $0.kind != kind && content.word(for: $0.wordID) != nil }) {
                kind = kind == .meaning ? .spelling : .meaning
            }
        }
    }
}
