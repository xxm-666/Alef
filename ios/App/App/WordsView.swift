import SwiftUI

struct WordPreferences: Codable {
    var searchQuery = ""
    var activeFilter = "all"
    var initialLetter = "all"
    var sortOrder = "default"
    var showNiqqud = true
    var showCursive = false
    var mode = "browse"
    var mobileSubView: String? = nil
    var selectedWordId = "shalom"
    var cardsPage = 1
    var scrollTop: Double = 0
    var topic: String?
    var cardLayout: Bool?
    var frequency: WordFrequency?
    var frequencyTier: String?
    var selectedPackId: String?
    var difficulty: WordDifficulty?

    static let scopes = [("all", "全部"), ("learned", "已学习"), ("favorites", "收藏"), ("needs_review", "需复习"), ("due_srs", "到期复习")]
    static let frequencyTiers: [(String?, String)] = [(nil, "全部词库"), ("top1000", "Top 1000"), ("top2000", "Top 2000")]

    var activePackId: String? {
        if let selectedPackId { return selectedPackId }
        switch frequencyTier {
        case "top1000": return "pack_top1000"
        case "top2000": return "pack_top2000"
        default: return nil
        }
    }

    var scope: String { Self.scopes.contains { $0.0 == activeFilter } ? activeFilter : "all" }
    var selectedTopic: String? { topic ?? (scope == activeFilter ? nil : activeFilter) }
    var usesCards: Bool { cardLayout ?? (mode == "cards") }

    mutating func setMode(_ selected: String) {
        cardLayout = usesCards
        mode = selected == "browse" && usesCards ? "cards" : selected
    }

    mutating func setCardLayout(_ enabled: Bool) {
        cardLayout = enabled
        mode = enabled ? "cards" : "browse"
    }

    mutating func resetFilters() {
        searchQuery = ""
        activeFilter = "all"
        topic = nil
        initialLetter = "all"
        frequency = nil
        difficulty = nil
        sortOrder = "default"
    }
}

struct WordsView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @State private var audioScope = UUID()
    @Environment(\.dynamicTypeSize) private var typeSize
    let content: StudyContent
    @State private var openedWordID: String?
    @State private var showsFilters = false
    @State private var phraseCategory = "all"
    @State private var hidePhraseTranslation = false
    @State private var shadowingPhraseId: String?

    private var pinnedPacks: [StudyWordPack] {
        progress.pinnedWordPackIds.compactMap { content.wordPack(id: $0) }
    }

    private var currentPack: StudyWordPack? {
        if let id = preferences.activePackId,
           let matched = pinnedPacks.first(where: { $0.id == id }) {
            return matched
        }
        return pinnedPacks.first
    }

    var body: some View {
        let activePack = currentPack
        let topics = activePack.map(packTopics) ?? []
        let offlinePackID = activePack.flatMap { pack in
            !content.isFreeEdition || content.isFreePack(pack) ? pack.offlineAudioPackID : nil
        }
        StudyPage(keyboardDismissMode: .immediately, verticalBounce: .basedOnSize,
                  showsScrollToTop: true, audioScope: audioScope) {
            HStack(alignment: .top, spacing: 12) {
                StudyHeading(title: "内容库", eyebrow: "词库与内容")
                StudyProfileButton()
            }
            frequencyTierBar
            if let activePack, content.isFreeEdition && !content.isFreePack(activePack) {
                StudyWordPackPreview(pack: activePack, content: content)
            } else if let activePack {
                switch activePack.kind {
                case .course:
                    StudyCoursePackPreviewView(pack: activePack, content: content)
                case .phrases:
                    phraseLibrary
                case .readings:
                    StudyReadingLibrary(content: content, showNiqqud: setting(\.showNiqqud), showCursive: setting(\.showCursive),
                                        searchQuery: "")
                case .words:
                    learnedWordsEntryBanner
                    if !topics.isEmpty {
                        packSubcategoryBar(topics)
                    }
                    quickTogglesBar
                    if hasFilters { activeFilters }
                    wordLibrary
                }
            } else {
                ContentUnavailableView {
                    Label("还没有固定学习包", systemImage: "square.grid.2x2")
                } description: {
                    Text("前往包管理，点按图钉即可把常用词包、情景短语或阅读固定到这里。")
                } actions: {
                    NavigationLink("打开包管理") {
                        StudyPackManagerView(content: content,
                                             showNiqqud: setting(\.showNiqqud),
                                             showCursive: setting(\.showCursive))
                    }
                    .buttonStyle(StudyButtonStyle(prominent: true))
                }
            }
        }
        .studyHome()
        .loadsOfflineAudioPack(offlinePackID)
        .onChange(of: currentPack?.id) { _, _ in
            searchFocused = false
            if let topic = preferences.selectedTopic, !topics.isEmpty,
               !topics.contains(where: { $0.id == topic }) {
                var state = preferences
                state.topic = nil
                if !WordPreferences.scopes.contains(where: { $0.0 == state.activeFilter }) {
                    state.activeFilter = "all"
                }
                progress.write(state, for: "alef.wordsState.v1")
            }
        }
        .onDisappear { searchFocused = false }
        .navigationDestination(item: $openedWordID) { id in
            if let word = content.word(for: id) {
                WordDetailView(word: word, content: content, showNiqqud: preferences.showNiqqud,
                               showCursive: preferences.showCursive)
            }
        }
        .sheet(isPresented: $showsFilters) {
            NavigationStack {
                WordFilterSheet(content: content, preferences: preferences) { updated in
                    progress.write(updated, for: "alef.wordsState.v1")
                }
            }
            .presentationDragIndicator(.visible)
        }
    }

    private var preferences: WordPreferences { progress.read("alef.wordsState.v1", default: WordPreferences()) }

    private func setting<Value>(_ path: WritableKeyPath<WordPreferences, Value>) -> Binding<Value> {
        Binding(get: { preferences[keyPath: path] }, set: { value in
            var state = preferences
            state[keyPath: path] = value
            progress.write(state, for: "alef.wordsState.v1")
        })
    }

    private var filterSignature: [String] {
        let s = preferences
        return [
            s.activeFilter,
            s.selectedTopic ?? "",
            s.initialLetter,
            s.frequency?.rawValue ?? "",
            s.activePackId ?? "",
            s.difficulty?.rawValue ?? "",
            s.sortOrder,
            s.usesCards ? "cards" : "list",
        ]
    }

    private var frequencyTierBar: some View {
        let selected = currentPack?.id
        return ScrollView(.horizontal) {
            HStack(spacing: 6) {
                ForEach(pinnedPacks) { pack in
                    let symbol = content.isFreeEdition && !content.isFreePack(pack) ? "lock" : pack.symbol
                    packBarPill(pack.shortTitle, symbol: symbol, active: selected == pack.id) {
                        var state = preferences
                        state.selectedPackId = pack.id
                        state.frequencyTier = nil
                        progress.write(state, for: "alef.wordsState.v1")
                    }
                }
                NavigationLink {
                    StudyPackManagerView(content: content,
                                         showNiqqud: setting(\.showNiqqud),
                                         showCursive: setting(\.showCursive))
                } label: {
                    Label("包管理", systemImage: "square.grid.2x2")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(progress.theme.accent)
                        .padding(.horizontal, 11)
                        .frame(minHeight: 36)
                        .background(progress.theme.highlightedSurface, in: RoundedRectangle(cornerRadius: 11, style: .continuous))
                        .contentShape(RoundedRectangle(cornerRadius: 11, style: .continuous))
                }
                .buttonStyle(.plain)
            }
        }
        .scrollIndicators(.hidden)
    }

    private func packBarPill(_ title: String, symbol: String?, active: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Group {
                if let symbol {
                    Label(LocalizedStringKey(title), systemImage: symbol)
                } else {
                    Text(LocalizedStringKey(title))
                }
            }
            .font(.caption.weight(.semibold))
            .foregroundStyle(active ? Color.white : progress.theme.ink)
            .padding(.horizontal, 12)
            .frame(minHeight: 36)
            .background(active ? progress.theme.primaryButton : progress.theme.insetSurface,
                        in: RoundedRectangle(cornerRadius: 11, style: .continuous))
            .contentShape(RoundedRectangle(cornerRadius: 11, style: .continuous))
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(active ? .isSelected : [])
    }

    private func packTopics(_ pack: StudyWordPack) -> [StudyWordPackSubcategory] {
        guard !pack.subcategories.isEmpty else { return [] }
        if content.wordTopics.isEmpty { return pack.subcategories }
        return content.wordTopics(in: content.words(inPack: pack.id))
    }

    private func packSubcategoryBar(_ topics: [StudyWordPackSubcategory]) -> some View {
        let selectedTopic = preferences.selectedTopic
        return ScrollView(.horizontal) {
            HStack(spacing: 6) {
                quickPill("全部", active: selectedTopic == nil) {
                    var state = preferences
                    state.topic = nil
                    if !WordPreferences.scopes.contains(where: { $0.0 == state.activeFilter }) {
                        state.activeFilter = "all"
                    }
                    progress.write(state, for: "alef.wordsState.v1")
                }
                ForEach(topics) { sub in
                    let isSelected = selectedTopic == sub.id
                    quickPill(sub.shortTitle, symbol: sub.symbol, active: isSelected) {
                        var state = preferences
                        state.topic = isSelected ? nil : sub.id
                        if !WordPreferences.scopes.contains(where: { $0.0 == state.activeFilter }) {
                            state.activeFilter = "all"
                        }
                        progress.write(state, for: "alef.wordsState.v1")
                    }
                }
            }
        }
        .scrollIndicators(.hidden)
    }

    private var learnedWordsEntryBanner: some View {
        let allWords = StudyContent.uniqueVocabulary(content.words)
        let learned = allWords.filter { progress.effectiveWordMastery($0.id) != .unlearned }
        let masteredCount = learned.filter { progress.effectiveWordMastery($0.id) == .mastered }.count
        let learningCount = learned.count - masteredCount
        return NavigationLink {
            LearnedWordsView(content: content)
        } label: {
            StudyCard(padding: 12) {
                HStack(spacing: 12) {
                    StudyIconBadge(symbol: "checkmark.seal.fill", colors: progress.theme.heroGradient)
                    VStack(alignment: .leading, spacing: 3) {
                        HStack(spacing: 6) {
                            Text("已学习单词")
                                .font(.subheadline.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Text("\(learned.count) / \(allWords.count)")
                                .font(.caption2.weight(.bold).monospacedDigit())
                                .foregroundStyle(progress.theme.success)
                                .padding(.horizontal, 7)
                                .padding(.vertical, 2)
                                .background(progress.theme.successSurface, in: Capsule())
                        }
                        Text("已掌握 \(masteredCount) 词 · 学习中 \(learningCount) 词 · 查看进度与复习排程")
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                            .lineLimit(1)
                    }
                    Spacer(minLength: 4)
                    HStack(spacing: 2) {
                        Text("查看")
                            .font(.caption.weight(.semibold))
                        Image(systemName: "chevron.right")
                            .font(.caption2.weight(.bold))
                    }
                    .foregroundStyle(progress.theme.accent)
                }
            }
        }
        .buttonStyle(.plain)
    }

    private var quickTogglesBar: some View {
        let favoritesOnly = preferences.scope == "favorites"
        return ScrollView(.horizontal) {
            HStack(spacing: 6) {
                quickPill(hasFilters ? "筛选 · 已启用" : "筛选",
                          symbol: "line.3.horizontal.decrease",
                          active: hasFilters) {
                    showsFilters = true
                }
                quickPill(preferences.showNiqqud ? "● 元音点" : "○ 元音点", active: preferences.showNiqqud) {
                    var state = preferences
                    state.showNiqqud.toggle()
                    progress.write(state, for: "alef.wordsState.v1")
                }
                quickPill("手写体", symbol: "pencil.tip", active: preferences.showCursive) {
                    var state = preferences
                    state.showCursive.toggle()
                    progress.write(state, for: "alef.wordsState.v1")
                }
                quickPill("仅看收藏", symbol: favoritesOnly ? "bookmark.fill" : "bookmark", active: favoritesOnly) {
                    var state = preferences
                    state.topic = state.selectedTopic
                    state.activeFilter = favoritesOnly ? "all" : "favorites"
                    progress.write(state, for: "alef.wordsState.v1")
                }
                quickPill(preferences.usesCards ? "卡片布局" : "列表布局",
                          symbol: preferences.usesCards ? "square.grid.2x2" : "list.bullet",
                          active: preferences.usesCards) {
                    var state = preferences
                    state.setCardLayout(!state.usesCards)
                    progress.write(state, for: "alef.wordsState.v1")
                }
            }
        }
        .scrollIndicators(.hidden)
    }

    private func quickPill(_ title: String, symbol: String? = nil, active: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Group {
                if let symbol {
                    Label(LocalizedStringKey(title), systemImage: symbol)
                } else {
                    Text(LocalizedStringKey(title))
                }
            }
            .font(.caption.weight(.semibold))
            .foregroundStyle(active ? Color.white : progress.theme.ink)
            .padding(.horizontal, 12)
            .frame(minHeight: 36)
            .background(active ? progress.theme.primaryButton : progress.theme.insetSurface, in: Capsule())
            .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(active ? .isSelected : [])
    }

    private var hasFilters: Bool {
        let settings = preferences
        return (settings.scope != "all" && settings.scope != "favorites") || settings.selectedTopic != nil
            || settings.initialLetter != "all" || settings.frequency != nil || settings.difficulty != nil
            || settings.sortOrder != "default"
    }

    private var activeFilters: some View {
        Button {
            var state = preferences
            state.resetFilters()
            progress.write(state, for: "alef.wordsState.v1")
        } label: {
            Label("\(filterDescription) · 清除筛选", systemImage: "xmark.circle")
                .font(.footnote)
                .frame(minHeight: 44)
        }
        .buttonStyle(.plain)
        .foregroundStyle(progress.theme.accent)
    }

    private var filterDescription: String {
        let settings = preferences
        var labels = [WordPreferences.scopes.first { $0.0 == settings.scope }?.1 ?? "全部"]
        if let packId = settings.activePackId, let pack = content.wordPack(id: packId) {
            labels.append(studyL10n(pack.title))
        }
        if let topic = settings.selectedTopic { labels.append(content.wordTopicTitle(topic) ?? topic) }
        if let frequency = settings.frequency { labels.append(frequency.label) }
        if let difficulty = settings.difficulty { labels.append(difficulty.label) }
        if settings.initialLetter != "all" { labels.append(studyL10n("首字母 %@", settings.initialLetter)) }
        if settings.sortOrder == "frequency" { labels.append(studyL10n("高频优先")) }
        else if settings.sortOrder == "alpha" { labels.append(studyL10n("字母")) }
        return labels.joined(separator: " · ")
    }

    private var filteredWords: [StudyWord] {
        guard let activePack = currentPack, activePack.kind == .words else { return [] }
        let settings = preferences
        let favorites = Set(progress.favorites)
        let schedule = progress.schedule
        let scope = settings.scope
        let topic = settings.selectedTopic
        let sourceWords = content.words(inPack: activePack.id, includingEquivalentEntries: true)
        let matches = sourceWords.filter { word in
            let include = switch scope {
            case "learned": progress.effectiveWordMastery(word.id) != .unlearned
            case "favorites": favorites.contains(word.id)
            case "needs_review": progress.effectiveWordMastery(word.id) != .mastered
            case "due_srs": schedule[word.id]?.isDue == true
            default: true
            }
            return include
                && (topic.map(word.matchesTopic) ?? true)
                && (settings.frequency == nil || word.frequency == settings.frequency)
                && (settings.difficulty == nil || word.difficulty == settings.difficulty)
                && (settings.initialLetter == "all" || word.hebrewUnpointed.hasPrefix(settings.initialLetter))
        }
        let words = scope == "all" ? StudyContent.uniqueVocabulary(matches) : matches
        switch settings.sortOrder {
        case "alpha":
            return words.sorted { $0.hebrewUnpointed < $1.hebrewUnpointed }
        case "frequency":
            return words.sorted {
                let lhs = ($0.frequencyRank ?? Int.max, $0.frequency.rank, $0.hebrewUnpointed)
                let rhs = ($1.frequencyRank ?? Int.max, $1.frequency.rank, $1.hebrewUnpointed)
                return lhs < rhs
            }
        default:
            return words
        }
    }

    @ViewBuilder private var wordLibrary: some View {
        let prefs = preferences
        let words = filteredWords
        let favorites = Set(progress.favorites)
        let masteredCount = words.reduce(into: 0) { count, word in
            if progress.effectiveWordMastery(word.id) == .mastered { count += 1 }
        }
        let activePack = currentPack
        let showRank = activePack != nil || prefs.sortOrder == "frequency"
        HStack(spacing: 8) {
            if let activePack {
                HStack(spacing: 4) {
                    Text(LocalizedStringKey(activePack.title))
                    Text("·")
                    Text("共 \(words.count) 词")
                }
                .font(.caption.weight(.semibold))
                .foregroundStyle(progress.theme.accent)
            } else {
                Text("共 \(words.count) 词")
                    .font(.caption.weight(.medium))
                    .foregroundStyle(progress.theme.mutedInk)
            }
            Spacer(minLength: 0)
            if !words.isEmpty {
                Text("已掌握 \(masteredCount)/\(words.count)")
                    .font(.caption.weight(.medium))
                    .foregroundStyle(progress.theme.mutedInk)
                    .monospacedDigit()
            }
        }
        if words.isEmpty {
            ContentUnavailableView {
                Label("没有匹配的单词", systemImage: "magnifyingglass")
            } description: {
                Text(studyL10n("当前「%@」下没有符合筛选条件的单词，可调整筛选或切换其他学习包。", activePack.map { studyL10n($0.shortTitle) } ?? studyL10n("当前包")))
            } actions: {
                Button("清除筛选") {
                    var state = prefs
                    state.resetFilters()
                    progress.write(state, for: "alef.wordsState.v1")
                }
                .buttonStyle(StudyButtonStyle())
            }
        } else {
            StudyPaginatedWords(words: words, filters: filterSignature + [activePack?.id ?? ""],
                                gridMinimumWidth: prefs.usesCards ? (typeSize.isAccessibilitySize ? 280 : 152) : nil) { word in
                wordRow(word, favorite: favorites.contains(word.id), mastery: progress.effectiveWordMastery(word.id),
                        stacked: prefs.usesCards || typeSize.isAccessibilitySize,
                        showNiqqud: prefs.showNiqqud, showCursive: prefs.showCursive, showRank: showRank)
            }
        }
    }

    private func wordRow(_ word: StudyWord, favorite: Bool, mastery: Mastery, stacked: Bool, showNiqqud: Bool, showCursive: Bool, showRank: Bool) -> some View {
        let layout = stacked ? AnyLayout(VStackLayout(alignment: .leading, spacing: 6)) : AnyLayout(HStackLayout(spacing: 0))
        return StudyCard(padding: stacked ? 10 : 7) {
            layout {
                if !stacked { wordMasteryMenu(word, mastery: mastery) }
                Button {
                    searchFocused = false
                    openedWordID = word.id
                } label: {
                    let hebrew = HebrewText(text: showNiqqud ? word.hebrew : word.hebrewUnpointed,
                                            cursive: showCursive, size: stacked ? 30 : 28)
                        .lineLimit(stacked ? nil : 2)
                        .minimumScaleFactor(0.75)
                    let details = VStack(alignment: .leading, spacing: 3) {
                        HStack(spacing: 5) {
                            if showRank, let rank = word.frequencyRank {
                                Text("#\(rank)")
                                    .font(.caption2.weight(.bold))
                                    .monospacedDigit()
                                    .foregroundStyle(progress.theme.accent)
                                    .padding(.horizontal, 5)
                                    .padding(.vertical, 2)
                                    .background(progress.theme.highlightedSurface, in: Capsule())
                            }
                            Text(word.transliteration)
                                .font(stacked ? .caption.weight(.semibold) : .subheadline.weight(.semibold))
                                .foregroundStyle(stacked ? progress.theme.accent : progress.theme.ink)
                                .lineLimit(1)
                        }
                        Text(word.meaningZh)
                            .font(stacked ? .subheadline.weight(.medium) : .caption)
                            .foregroundStyle(stacked ? progress.theme.ink : progress.theme.mutedInk)
                            .lineLimit(stacked ? 2 : 1)
                    }
                    Group {
                        if stacked {
                            let stageShape = RoundedRectangle(cornerRadius: 12, style: .continuous)
                            VStack(alignment: .leading, spacing: 8) {
                                hebrew
                                    .frame(maxWidth: .infinity, minHeight: 42, alignment: .center)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 8)
                                    .background(progress.theme.insetSurface, in: stageShape)
                                    .overlay {
                                        stageShape.strokeBorder(progress.theme.outline.opacity(0.65), lineWidth: 1)
                                    }
                                details
                                    .padding(.horizontal, 2)
                            }
                        } else {
                            HStack(spacing: 6) {
                                details
                                Spacer(minLength: 4)
                                hebrew
                            }
                        }
                    }
                    .frame(maxWidth: .infinity, minHeight: 46, alignment: .leading)
                    .contentShape(Rectangle())
                    .accessibilityElement(children: .combine)
                    .accessibilityValue(mastery.title)
                }
                .buttonStyle(.plain)
                .studyCopyMenu(showNiqqud ? word.hebrew : word.hebrewUnpointed)
                if stacked {
                    Rectangle()
                        .fill(progress.theme.outline.opacity(0.55))
                        .frame(height: 1)
                }
                HStack(spacing: 0) {
                    if stacked { wordMasteryMenu(word, mastery: mastery) }
                    PronunciationButton(hebrew: word.hebrew, iconOnly: true,
                                        title: studyL10n("播放%@的发音", word.meaningZh))
                    if stacked { Spacer(minLength: 0) }
                    Button { progress.toggleFavorite(word.id) } label: {
                        Image(systemName: favorite ? "bookmark.fill" : "bookmark")
                            .frame(width: 44, height: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .foregroundStyle(progress.theme.accent)
                    .accessibilityLabel(favorite ? "取消收藏\(word.meaningZh)" : "收藏\(word.meaningZh)")
                }
            }
        }
    }

    private func wordMasteryMenu(_ word: StudyWord, mastery: Mastery) -> some View {
        let proficiency = progress.wordProficiency(word.id)
        let tint = proficiency > 0 ? StudyProficiencyStyle.color(for: proficiency) : progress.theme.mutedInk
        let surface = proficiency > 0 ? tint.opacity(0.14) : progress.theme.insetSurface
        return VStack(spacing: 3) {
            Image(systemName: mastery.symbol).font(.subheadline)
            Text(LocalizedStringKey(mastery.title)).font(.caption2.weight(.semibold))
        }
        .foregroundStyle(tint)
        .padding(.horizontal, 6)
        .frame(minWidth: 46, minHeight: 46)
        .background(surface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
        .accessibilityElement(children: .ignore)
        .accessibilityLabel("\(word.meaningZh)的状态")
        .accessibilityValue(mastery.title)
    }

    private func masteryTint(_ mastery: Mastery) -> Color {
        switch mastery {
        case .mastered: progress.theme.success
        case .learning: progress.theme.learningAction
        case .unlearned: progress.theme.mutedInk
        }
    }

    private func masterySurface(_ mastery: Mastery) -> Color {
        switch mastery {
        case .mastered: progress.theme.successSurface
        case .learning: progress.theme.highlightedSurface
        case .unlearned: progress.theme.insetSurface
        }
    }

    private var phraseLibrary: some View {
        let categories = content.phraseCategories.keys.sorted()
        let favorites: [String] = progress.read("alef.native.phraseFavorites.v1", default: [])
        return VStack(alignment: .leading, spacing: 12) {
            ScrollView(.horizontal) {
                HStack(spacing: 6) {
                    phraseScope("全部场景", key: "all")
                    phraseScope("收藏", key: "favorites")
                    ForEach(categories, id: \.self) { key in
                        phraseScope(content.phraseCategories[key]?.label ?? key, key: key)
                    }
                }
            }
            .scrollIndicators(.hidden)
            Menu {
                Toggle("隐藏中文，自测释义", isOn: $hidePhraseTranslation)
                Toggle("显示元音点", isOn: setting(\.showNiqqud))
                Toggle("手写体", isOn: setting(\.showCursive))
            } label: {
                Label("短语显示", systemImage: "textformat").frame(minHeight: 44)
            }
            .buttonStyle(StudyButtonStyle())
            let phrases = content.phrases.filter { phrase in
                phraseCategory == "all" || phrase.scenario == phraseCategory
                    || (phraseCategory == "favorites" && favorites.contains(phrase.id))
            }
            if phrases.isEmpty {
                ContentUnavailableView("还没有收藏短语", systemImage: "bookmark")
            }
            let prefs = preferences
            LazyVStack(spacing: 9) {
                ForEach(phrases) { phrase in
                    phraseRow(phrase, favorites: favorites, showNiqqud: prefs.showNiqqud, showCursive: prefs.showCursive)
                }
            }
        }
    }

    private func phraseScope(_ title: String, key: String) -> some View {
        Button(LocalizedStringKey(title)) { phraseCategory = key }
            .buttonStyle(StudyButtonStyle(selected: phraseCategory == key))
            .accessibilityAddTraits(phraseCategory == key ? .isSelected : [])
    }

    private func phraseRow(_ phrase: StudyPhrase, favorites: [String], showNiqqud: Bool, showCursive: Bool) -> some View {
        let saved = favorites.contains(phrase.id)
        let isShadowing = shadowingPhraseId == phrase.id
        let displayedPhrase = showNiqqud ? phrase.hebrew : phrase.hebrewUnpointed
        return StudyCard {
            VStack(alignment: .trailing, spacing: 4) {
                HebrewText(text: displayedPhrase,
                           cursive: showCursive, size: 34, style: .title)
                Text(phrase.transliteration).font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                if !hidePhraseTranslation {
                    Text(phrase.meaningZh).font(.headline)
                }
            }
            .multilineTextAlignment(.trailing)
            .frame(maxWidth: .infinity, alignment: .trailing)
            if !hidePhraseTranslation, let note = phrase.note {
                Text(note).font(.footnote).foregroundStyle(progress.theme.mutedInk)
            }

            HStack(spacing: 4) {
                PronunciationButton(hebrew: phrase.hebrew, iconOnly: true, title: "播放短语原音")
                Menu {
                    Button("慢速播放（0.68×）", systemImage: "tortoise") {
                        audio.speak(phrase.hebrew, rate: 0.68, scope: audioScope)
                    }
                    Button(LocalizedStringKey(isShadowing ? "收起跟读" : "跟读"), systemImage: "mic") {
                        shadowingPhraseId = isShadowing ? nil : phrase.id
                    }
                } label: {
                    Image(systemName: "ellipsis.circle")
                        .frame(width: 44, height: 44)
                        .contentShape(Rectangle())
                }
                .accessibilityLabel("短语播放与跟读选项")
                StudyCopyButton(text: displayedPhrase, iconOnly: true)
                Spacer(minLength: 0)
                Button {
                    let updated = saved ? favorites.filter { $0 != phrase.id } : favorites + [phrase.id]
                    progress.write(updated, for: "alef.native.phraseFavorites.v1")
                } label: {
                    Image(systemName: saved ? "bookmark.fill" : "bookmark")
                        .frame(width: 44, height: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(saved ? "取消收藏短语" : "收藏短语")
            }
            .foregroundStyle(progress.theme.accent)
            if isShadowing {
                ShadowingPracticeCard(hebrew: phrase.hebrew, title: "跟读短句")
            }
        }
    }
}

private struct WordFilterSheet: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dismiss) private var dismiss
    @Environment(\.dynamicTypeSize) private var typeSize
    let content: StudyContent
    @State var preferences: WordPreferences
    let apply: (WordPreferences) -> Void

    var body: some View {
        StudyPage {
            StudySectionTitle("范围")
            StudySegments(title: "范围", options: WordPreferences.scopes,
                          selection: Binding(get: { preferences.scope }, set: {
                preferences.topic = preferences.selectedTopic
                preferences.activeFilter = $0
            }))
            StudySectionTitle("常用程度")
            StudySegments(title: "常用程度",
                          options: [(nil, "不限")] + WordFrequency.allCases.map { (Optional($0), $0.label) },
                          selection: $preferences.frequency)
            StudySectionTitle("拼读难度")
            StudySegments(title: "拼读难度",
                          options: [(nil, "不限")] + WordDifficulty.allCases.map { (Optional($0), $0.label) },
                          selection: $preferences.difficulty)
            StudySectionTitle("主题")
            LazyVGrid(columns: [GridItem(.adaptive(minimum: typeSize.isAccessibilitySize ? 245 : 100), spacing: 7)], spacing: 7) {
                topicButton("不限主题", key: nil)
                if content.wordTopics.isEmpty {
                    ForEach(content.wordCategories.keys.sorted(), id: \.self) { key in
                        topicButton(content.wordTopicTitle(key) ?? key, key: key)
                    }
                } else {
                    ForEach(content.wordTopics) { topic in
                        topicButton(topic.title, key: topic.id)
                    }
                }
            }
            StudySectionTitle("首字母")
            ScrollView(.horizontal) {
                HStack(spacing: 5) {
                    initialButton("全部", key: "all")
                    ForEach(content.letters) { letter in initialButton(letter.hebrew, key: letter.hebrew) }
                }
            }
            .scrollIndicators(.hidden)
            StudySectionTitle("排序与显示")
            StudySegments(title: "排序",
                          options: [("default", "默认"), ("frequency", "高频优先"), ("alpha", "字母")],
                          selection: $preferences.sortOrder)
            Toggle("元音点（Niqqud）", isOn: $preferences.showNiqqud).frame(minHeight: 44)
            StudySegments(title: "字形", options: [(false, "印刷体"), (true, "手写体")], selection: $preferences.showCursive)
            Toggle("卡片布局", isOn: Binding(get: { preferences.usesCards }, set: {
                preferences.setCardLayout($0)
            }))
            .frame(minHeight: 44)
        }
        .studyDetail("筛选与排序")
        .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button("取消") { dismiss() } }
            ToolbarItem(placement: .topBarTrailing) {
                Button("重置") {
                    preferences.resetFilters()
                    preferences.sortOrder = "default"
                    preferences.showCursive = false
                    preferences.showNiqqud = true
                    preferences.setCardLayout(false)
                }
            }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            StudyActionBar {
                Button {
                    apply(preferences)
                    dismiss()
                } label: {
                    Text("显示筛选结果").frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
            }
        }
    }

    private func topicButton(_ title: String, key: String?) -> some View {
        Button {
            preferences.activeFilter = preferences.scope
            preferences.topic = key
        } label: {
            Text(title).multilineTextAlignment(.center).frame(maxWidth: .infinity)
        }
        .buttonStyle(StudyButtonStyle(selected: preferences.selectedTopic == key))
        .accessibilityAddTraits(preferences.selectedTopic == key ? .isSelected : [])
    }

    private func initialButton(_ title: String, key: String) -> some View {
        Button {
            preferences.initialLetter = key
        } label: {
            Text(title).frame(minWidth: 24)
        }
        .buttonStyle(StudyButtonStyle(selected: preferences.initialLetter == key))
        .accessibilityAddTraits(preferences.initialLetter == key ? .isSelected : [])
    }
}

private struct StudyReadingLibrary: View {
    @Environment(StudyPurchases.self) private var purchases
    let content: StudyContent
    @Binding var showNiqqud: Bool
    @Binding var showCursive: Bool
    var searchQuery: String = ""

    var body: some View {
        let query = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines)
        let matchingCategories = content.readingCategories.keys.sorted().filter { category in
            !readings(in: category, query: query).isEmpty
        }
        if matchingCategories.isEmpty {
            ContentUnavailableView("没有匹配的阅读篇目", systemImage: "magnifyingglass")
        } else {
            ForEach(matchingCategories, id: \.self) { category in
                StudySectionTitle(content.readingCategories[category] ?? category)
                StudyCard(padding: 10, spacing: 2) {
                    let items = readings(in: category, query: query)
                    ForEach(items) { reading in
                        if reading.id != items.first?.id { Divider() }
                        NavigationLink {
                            StudyReadingView(reading: reading, isFree: content.isFreeReading(reading.id),
                                             showNiqqud: $showNiqqud, showCursive: $showCursive)
                        } label: {
                            let details = ["\(reading.sentences.count) 句", "阅读理解"] + reading.audioStyles.map(\.title)
                            let canRead = purchases.hasFullAccess || content.isFreeReading(reading.id)
                            StudyRow(title: reading.title, symbol: canRead ? "text.book.closed" : "lock",
                                     subtitle: details.joined(separator: " · "))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
    }

    private func readings(in category: String, query: String) -> [StudyReading] {
        content.readings.filter { reading in
            guard reading.category == category else { return false }
            if query.isEmpty { return true }
            return reading.title.localizedStandardContains(query)
                || (reading.source?.localizedStandardContains(query) ?? false)
        }
    }
}

struct WordDetailView: View {
    @Environment(StudyProgress.self) private var progress
    let word: StudyWord
    let content: StudyContent
    @State var showNiqqud: Bool
    @State var showCursive: Bool
    @State private var isRecording = false

    init(word: StudyWord, content: StudyContent, showNiqqud: Bool = true, showCursive: Bool = false) {
        self.word = word
        self.content = content
        _showNiqqud = State(initialValue: showNiqqud)
        _showCursive = State(initialValue: showCursive)
    }

    private var displayedWord: String { showNiqqud ? word.hebrew : word.hebrewUnpointed }

    private let formLabels = [("ms", "阳性单数"), ("fs", "阴性单数"), ("mp", "阳性复数"), ("fp", "阴性复数"),
                              ("infinitive", "不定式"), ("past3ms", "过去式"), ("singular", "单数"), ("plural", "复数")]

    var body: some View {
        StudyPage {
            StudyCard {
                HStack(alignment: .top, spacing: 12) {
                    VStack(alignment: .leading, spacing: 6) {
                        let tag = [content.wordTopicTitle(word.topic ?? word.category), word.partOfSpeech, word.grammarTag]
                            .compactMap { $0 }
                            .filter { !$0.isEmpty }
                            .joined(separator: " · ")
                        if !tag.isEmpty {
                            Text(tag)
                                .font(.caption2.weight(.bold))
                                .foregroundStyle(progress.theme.accent)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 4)
                                .background(progress.theme.highlightedSurface, in: Capsule())
                        }
                        let freqText = word.frequencyRank.map { "\(word.frequency.label) #\($0)" } ?? word.frequency.label
                        Text("\(freqText) · \(word.difficulty.label)")
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                        HebrewText(text: displayedWord, cursive: showCursive,
                                   size: 56, style: .largeTitle)
                        Text("\(word.transliteration)  \(word.ipa)")
                            .font(.subheadline.weight(.medium)).foregroundStyle(progress.theme.mutedInk)
                        Text(word.meaningZh).font(.title3.weight(.bold)).foregroundStyle(progress.theme.ink)
                    }
                    Spacer(minLength: 0)
                    VStack(spacing: 0) {
                        PronunciationButton(hebrew: word.hebrew, iconOnly: true,
                                            title: "播放单词发音")
                            .disabled(isRecording)
                        StudyCopyButton(text: displayedWord, iconOnly: true)
                    }
                }
            }
            if let sentence = word.sentence {
                StudySectionTitle("例句")
                StudyCard {
                    WordExampleRow(example: StudyExample(hebrew: sentence.hebrew, transliteration: sentence.transliteration,
                                                         meaning: sentence.meaningZh, note: nil),
                                   showNiqqud: showNiqqud, cursive: showCursive)
                        .disabled(isRecording)
                }
            }
            let wordMastery = progress.effectiveWordMastery(word.id)
            StudyProficiencyCard(
                proficiency: progress.wordProficiency(word.id),
                schedule: progress.schedule[word.id],
                mastery: wordMastery
            ) {
                progress.setWord(word.id, mastery: wordMastery == .mastered ? .learning : .mastered)
            }
            StudyCard {
                DisclosureGroup("跟读录音对比") {
                    ShadowingPracticeCard(hebrew: word.hebrew, recordingState: $isRecording)
                        .padding(.top, 6)
                }
            }
            references
        }
        .studyDetail("单词详情")
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu("显示选项", systemImage: "textformat") {
                    Toggle("显示元音点", isOn: $showNiqqud)
                    Toggle("使用手写体", isOn: $showCursive)
                }
            }
            ToolbarItem(placement: .topBarTrailing) {
                StudyMemoryCurveEntry(item: .word(word.id))
            }
            ToolbarItem(placement: .topBarTrailing) {
                Button {
                    progress.toggleFavorite(word.id)
                } label: {
                    let saved = progress.favorites.contains(word.id)
                    Label(LocalizedStringKey(saved ? "取消收藏" : "收藏"), systemImage: saved ? "bookmark.fill" : "bookmark")
                }
            }
        }
    }

    private var references: some View {
    StudyCard {
        DisclosureGroup("用法与词形") {
            VStack(alignment: .leading, spacing: 10) {
                StudyNotice(title: [word.partOfSpeech, word.grammarTag].filter { !$0.isEmpty }.joined(separator: " · "),
                            symbol: "info.circle")
                ForEach(word.rootKeys, id: \.self) { root in
                    let familyCount = content.words(withRoot: root).count
                    NavigationLink {
                        RootFamilyView(root: root, content: content)
                    } label: {
                        StudyCard(padding: 10) {
                            StudyRow(title: studyL10n("词根 · %@", root),
                                     symbol: "point.3.connected.trianglepath.dotted",
                                     value: studyL10n("%lld 词", familyCount))
                        }
                    }
                    .buttonStyle(.plain)
                }
                if !word.note.isEmpty {
                    Text(word.note).font(.subheadline)
                }
                if !letters.isEmpty {
                    StudySectionTitle("拆成字母")
                    letterLinks
                }
                let forms = content.inflections[word.id] ?? [:]
                if !forms.isEmpty {
                    StudySectionTitle("词形变化")
                    ForEach(formLabels, id: \.0) { key, label in
                        if let form = forms[key] {
                            let displayedForm = showNiqqud ? form.hebrew : withoutHebrewMarks(form.hebrew)
                            HStack {
                                HebrewText(text: displayedForm, cursive: showCursive, size: 29)
                                    .studyCopyMenu(displayedForm)
                                VStack(alignment: .leading, spacing: 3) {
                                    Text(form.translit).font(.subheadline.weight(.medium))
                                    Text(form.label ?? label).font(.caption).foregroundStyle(progress.theme.mutedInk)
                                }
                                Spacer(minLength: 0)
                                PronunciationButton(hebrew: form.hebrew, iconOnly: true,
                                                    title: studyL10n("播放%@", form.label ?? label))
                            }
                        }
                    }
                }
            }
            .padding(.top, 8)
        }
    }
    }

    private var letterLinks: some View {
        ScrollView(.horizontal) {
            HStack(spacing: 7) {
                ForEach(Array(letters.enumerated()), id: \.offset) { _, entry in
                    let glyph = String(entry.character)
                    let finalForm = entry.letter.sofit == glyph
                    NavigationLink {
                        LetterStudyView(letter: entry.letter, content: content, showsFinalForm: finalForm)
                    } label: {
                        Group {
                            if showCursive {
                                StudyCursiveLetter(letter: entry.letter, finalForm: finalForm, size: 25)
                            } else {
                                HebrewText(text: glyph, size: 25)
                            }
                        }
                        .frame(minWidth: 48, minHeight: 44)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 10))
                        .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(entry.letter.nameChinese)
                }
            }
        }
        .environment(\.layoutDirection, .rightToLeft)
        .scrollIndicators(.hidden)
    }

    private var letters: [(character: Character, letter: StudyLetter)] {
        withoutHebrewMarks(displayedWord).compactMap { character in
            let glyph = String(character)
            guard let letter = content.letters.first(where: { $0.hebrew == glyph || $0.sofit == glyph }) else { return nil }
            return (character, letter)
        }
    }
}

struct StudyReadingView: View {
    @Environment(StudyPurchases.self) private var purchases
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize
    let reading: StudyReading
    let isFree: Bool
    private var showNiqqudBinding: Binding<Bool>?
    private var showCursiveBinding: Binding<Bool>?
    @State private var niqqudMode: ReadingNiqqudMode
    @State private var showCursive: Bool
    @State private var showTranslation = false
    @State private var answer: Int?
    @State private var celebration: StudyAnswerCelebration?
    @State private var selectedGloss: GlossSelection?
    @State private var revealedPointed: Set<Int> = []
    @State private var activeSentence: Int?
    @State private var shadowingSentence: Int?
    @State private var isRecording = false

    init(reading: StudyReading, isFree: Bool, showNiqqud: Binding<Bool>? = nil, showCursive: Binding<Bool>? = nil) {
        self.reading = reading
        self.isFree = isFree
        self.showNiqqudBinding = showNiqqud
        self.showCursiveBinding = showCursive
        _niqqudMode = State(initialValue: (showNiqqud?.wrappedValue ?? true) ? .full : .unpointed)
        _showCursive = State(initialValue: showCursive?.wrappedValue ?? false)
    }

    private struct GlossSelection: Equatable {
        let sentence: Int
        let term: Int
    }

    var body: some View {
        if purchases.hasFullAccess || isFree {
            reader
        } else {
            StudyPage {
                StudyCard {
                    StudySectionTitle(reading.title)
                    Text("阅读预览 · 全文共 \(reading.sentences.count) 句")
                        .font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                    if let first = reading.sentences.first {
                        HebrewText(text: first.hebrew, size: 28)
                        Text(first.chinese).font(.subheadline)
                        PronunciationButton(hebrew: first.hebrew, title: "试听首句")
                    }
                    StudyFullEditionLink()
                }
            }
            .studyDetail(reading.title, showsTabBar: true)
        }
    }

    private var reader: some View {
        StudyPage {
            if let source = reading.source {
                Text(source).font(.subheadline).foregroundStyle(progress.theme.mutedInk)
            }
            if niqqudMode == .assisted {
                StudyNotice(title: "过渡模式：仅重点生词保留元音点", symbol: "eye",
                            note: "打开句子操作，可查看带点原文。")
            }
            StudySectionTitle("原文与音频")
            Text("点按带下划线的词查看释义。").font(.footnote).foregroundStyle(progress.theme.mutedInk)
            StudyCard {
                ForEach(Array(reading.sentences.enumerated()), id: \.offset) { index, sentence in
                    if index > 0 { Divider() }
                    sentenceRow(sentence, at: index)
                }
            }
            StudySectionTitle("阅读理解")
            StudyCard { Text(reading.question.prompt).font(.headline) }
            ForEach(Array(reading.question.choices.enumerated()), id: \.offset) { index, choice in
                StudyAnswerButton(title: choice, submitted: answer == reading.question.correctIndex,
                                  selected: answer == index, correct: index == reading.question.correctIndex,
                                  optionLabel: studyOptionLabel(index)) {
                    answer = index
                    if index == reading.question.correctIndex {
                        progress.recordStudy()
                        celebration = StudyAnswerCelebration(combo: 0)
                    }
                }
            }
            if let answer {
                let correct = answer == reading.question.correctIndex
                StudyNotice(title: correct ? "回答正确" : "再读一下原文，然后重试",
                            symbol: correct ? "checkmark.circle" : "info.circle")
            }
        }
        .studyDetail(reading.title, showsTabBar: answer == reading.question.correctIndex)
        .studyAnswerCelebration(celebration)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Menu("阅读选项", systemImage: "slider.horizontal.3") {
                    Toggle("中希对照", isOn: $showTranslation)
                    Toggle("手写体", isOn: $showCursive)
                    Picker("元音点", selection: $niqqudMode) {
                        ForEach(ReadingNiqqudMode.allCases, id: \.self) { mode in
                            Text(LocalizedStringKey(mode.title)).tag(mode)
                        }
                    }
                }
            }
        }
        .onChange(of: niqqudMode) { _, mode in
            selectedGloss = nil
            revealedPointed.removeAll()
            showNiqqudBinding?.wrappedValue = (mode != .unpointed)
        }
        .onChange(of: showCursive) { _, enabled in
            showCursiveBinding?.wrappedValue = enabled
        }
    }

    private func sentenceRow(_ sentence: StudyReading.Sentence, at index: Int) -> some View {
        let text = reading.displayText(for: sentence, mode: niqqudMode)
        let glosses = reading.inlineGlosses(in: text)
        let selectedTerm = selectedGloss.flatMap { $0.sentence == index ? $0.term : nil }
        let showingPointed = niqqudMode != .full && revealedPointed.contains(index)
        let layout = typeSize.isAccessibilitySize
            ? AnyLayout(VStackLayout(alignment: .trailing, spacing: 2))
            : AnyLayout(HStackLayout(alignment: .top, spacing: 4))
        return VStack(alignment: .leading, spacing: 8) {
            layout {
                Text(attributedSentence(text, glosses: glosses, selectedTerm: selectedTerm))
                    .font(showCursive ? .custom("GveretLevin-Regular", size: 24, relativeTo: .title2) : .title2)
                    .multilineTextAlignment(.leading)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .environment(\.layoutDirection, .rightToLeft)
                    .environment(\.openURL, OpenURLAction { url in
                        guard url.scheme == "alef-gloss", let term = Int(url.lastPathComponent), glosses.indices.contains(term) else { return .discarded }
                        let selection = GlossSelection(sentence: index, term: term)
                        selectedGloss = selectedGloss == selection ? nil : selection
                        return .handled
                    })
                HStack(spacing: 0) {
                    if sentence.audio == nil {
                        PronunciationButton(hebrew: sentence.hebrew, iconOnly: true, title: "朗读第 \(index + 1) 句")
                            .disabled(isRecording)
                    }
                    Button {
                        activeSentence = activeSentence == index ? nil : index
                        shadowingSentence = nil
                    } label: {
                        Image(systemName: activeSentence == index ? "ellipsis.circle.fill" : "ellipsis.circle")
                            .frame(width: 44, height: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .foregroundStyle(progress.theme.accent)
                    .disabled(isRecording)
                    .accessibilityLabel("第 \(index + 1) 句操作")
                    .accessibilityValue(activeSentence == index ? "已展开" : "已收起")
                }
            }
            if let recording = sentence.audio {
                PronunciationButton(hebrew: sentence.hebrew, title: "播放\(recording.style.title)",
                                    bundledOnly: true, allowDownloadedRecording: true)
                    .disabled(isRecording)
                    .accessibilityHint("第 \(index + 1) 句")
                if let performer = recording.performer {
                    Text(performer)
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            if showingPointed {
                HebrewText(text: sentence.hebrew, size: 22)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .environment(\.layoutDirection, .rightToLeft)
                    .padding(8)
                    .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 8))
                    .studyCopyMenu(sentence.hebrew)
            }
            if let selectedTerm, glosses.indices.contains(selectedTerm) {
                let gloss = glosses[selectedTerm]
                Text("\(String(text[gloss.range])) · \(gloss.definition)")
                    .font(.subheadline)
                    .padding(8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(progress.theme.accent.opacity(0.12), in: RoundedRectangle(cornerRadius: 8))
            }
            if showTranslation {
                Text(sentence.chinese)
                    .foregroundStyle(.secondary)
                    .fixedSize(horizontal: false, vertical: true)
            }
            if activeSentence == index {
                let controls = Group {
                    StudyCopyButton(text: text, iconOnly: true)
                    Button {
                        shadowingSentence = shadowingSentence == index ? nil : index
                    } label: {
                        Label("跟读", systemImage: "mic")
                    }
                    .buttonStyle(StudyButtonStyle(selected: shadowingSentence == index))
                    .disabled(isRecording)
                    if niqqudMode != .full {
                        Button {
                            if revealedPointed.contains(index) { revealedPointed.remove(index) }
                            else { revealedPointed.insert(index) }
                        } label: {
                            Label(LocalizedStringKey(showingPointed ? "隐藏带点" : "带点对照"),
                                  systemImage: showingPointed ? "eye.slash" : "eye")
                        }
                        .buttonStyle(StudyButtonStyle(selected: showingPointed))
                    }
                }
                ViewThatFits(in: .horizontal) {
                    HStack(spacing: 6) { controls }.fixedSize(horizontal: true, vertical: false)
                    VStack(alignment: .leading, spacing: 6) { controls }
                }
                if shadowingSentence == index {
                    ShadowingPracticeCard(hebrew: sentence.hebrew, title: "跟读第 \(index + 1) 句", recordingState: $isRecording,
                                          referenceTitle: sentence.audio?.style.title)
                }
            }
        }
    }

    private func attributedSentence(_ text: String, glosses: [StudyReading.Gloss], selectedTerm: Int?) -> AttributedString {
        var contents = AttributedString()
        var next = text.startIndex
        for (index, gloss) in glosses.enumerated() {
            contents += AttributedString(String(text[next..<gloss.range.lowerBound]))
            var term = AttributedString(String(text[gloss.range]))
            term.link = URL(string: "alef-gloss://term/\(index)")
            term.underlineStyle = .single
            if index == selectedTerm { term.backgroundColor = progress.theme.accent.opacity(0.16) }
            contents += term
            next = gloss.range.upperBound
        }
        contents += AttributedString(String(text[next...]))
        return contents
    }
}

enum WordQuizKind: String, CaseIterable, Identifiable {
    case meaning, listening, spelling

    var id: Self { self }
    var title: String {
        switch self {
        case .meaning: "词义"
        case .listening: "听力"
        case .spelling: "拼写"
        }
    }
    var symbol: String {
        switch self {
        case .meaning: "book"
        case .listening: "headphones"
        case .spelling: "keyboard"
        }
    }
}

struct WordReviewView: View {
    let content: StudyContent
    @State private var words: [StudyWord]
    let kind: WordQuizKind

    init(content: StudyContent, words: [StudyWord], kind: WordQuizKind = .meaning) {
        self.content = content
        self.kind = kind
        _words = State(initialValue: words)
    }

    var body: some View {
        WordQuizView(content: content, words: words, kind: kind, reviewing: true)
    }
}

struct WordQuizView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @State private var audioScope = UUID()
    @Environment(\.dismiss) private var dismiss
    let content: StudyContent
    let words: [StudyWord]
    let kind: WordQuizKind
    var reviewing = false
    var mistakePractice = false
    var untilMastered = false

    private var usesQueue: Bool { reviewing || mistakePractice }
    private var remainingMasteryWords: [StudyWord] {
        words.filter { progress.effectiveWordMastery($0.id) != .mastered }
    }

    @State private var target: StudyWord?
    @State private var options: [StudyWord] = []
    @State private var spelling = ""
    @State private var result: Bool?
    @State private var selectedOption: String?
    @State private var correct = 0
    @State private var answered = 0
    @State private var answerRun = StudyAnswerRun()
    @State private var reviewIndex = 0
    @State private var queue: [StudyWord] = []
    @State private var requeuedIds: Set<String> = []
    @State private var requeuedThisTurn = false
    @State private var isRetryAnswer = false
    @State private var peekedSpellingHint = false
    @State private var showsSummary = false
    @State private var started = false

    private var showNiqqud: Bool {
        progress.read("alef.wordsState.v1", default: WordPreferences()).showNiqqud
    }

    var body: some View {
        ScrollViewReader { scroll in
            StudyPage(audioScope: audioScope) {
                if showsSummary {
                    summary
                } else if let target {
                    quizHeader
                    questionPrompt(target).id("word-question")
                    if kind == .spelling {
                        WordSpellingInput(wordId: target.id, spelling: $spelling, submitted: result != nil, onSubmit: confirm)
                    } else {
                        ForEach(Array(options.enumerated()), id: \.element.id) { index, option in
                            StudyAnswerButton(title: option.meaningZh, submitted: result != nil,
                                              selected: selectedOption == option.id, correct: option.id == target.id,
                                              optionLabel: studyOptionLabel(index)) {
                                selectedOption = option.id
                            }
                        }
                    }
                    if let result {
                        feedback(target, correct: result).id("word-result")
                    }
                } else if started {
                    ContentUnavailableView(
                        LocalizedStringKey(untilMastered ? "本阶单词已全部记住" : (reviewing ? "没有到期的单词" : "没有可用的单词")),
                        systemImage: untilMastered ? "checkmark.seal.fill" : (reviewing ? "calendar.badge.checkmark" : "character.book.closed"),
                        description: Text(
                            untilMastered
                                ? studyL10n("本阶全部 %lld 个单词均已掌握，可返回查看学习进度。", words.count)
                                : (reviewing ? studyL10n("在词库标记掌握度后，这里会显示到期的单词。") : studyL10n("可以返回练习中心选择其他题型。"))
                        )
                    )
                }
            }
            .onChange(of: target?.id) { _, _ in scroll.scrollTo("word-question", anchor: .top) }
            .onChange(of: result) { _, value in
                if value != nil { scroll.scrollTo("word-result", anchor: .bottom) }
            }
        }
        .studyDetail(
            reviewing ? "到期复习" : (mistakePractice ? studyL10n("%@错题练习", studyL10n(kind.title)) : (untilMastered ? "本阶单词测验" : studyL10n("%@练习", studyL10n(kind.title)))),
            showsTabBar: showsSummary || (started && target == nil)
        )
        .studyAnswerCelebration(answerRun.celebration)
        .toolbar {
            if !reviewing && answered > 0 && !showsSummary {
                ToolbarItem(placement: .topBarTrailing) {
                    Button("结束") { showsSummary = true }
                }
            }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            if started { StudyActionBar { quizAction } }
        }
        .task {
            guard !started else { return }
            started = true
            queue = words
            next(play: false)
        }
    }

    private var quizHeader: some View {
        HStack(spacing: 9) {
            ViewThatFits(in: .horizontal) {
                HStack(spacing: 10) { quizStatus }.fixedSize(horizontal: true, vertical: false)
                VStack(alignment: .leading, spacing: 5) { quizStatus }
            }
            Spacer(minLength: 0)
            if !usesQueue && result == nil && (!untilMastered || remainingMasteryWords.count > 1) {
                Button { next(play: true) } label: {
                    Image(systemName: "arrow.clockwise").frame(minWidth: 24)
                }
                .buttonStyle(StudyButtonStyle())
                .accessibilityLabel("换一题")
            }
        }
        .monospacedDigit()
    }

    @ViewBuilder private var quizStatus: some View {
        if usesQueue {
            Text("\(reviewIndex + 1) / \(queue.count)").font(.subheadline.weight(.semibold))
            ProgressView(value: Double(reviewIndex + 1), total: Double(max(1, queue.count)))
                .tint(progress.theme.accent)
                .frame(minWidth: 38, maxWidth: 160)
                .accessibilityLabel("复习进度")
        } else if untilMastered {
            let masteredCount = max(0, words.count - remainingMasteryWords.count)
            Text("已牢记 \(masteredCount) / \(words.count)").font(.subheadline.weight(.semibold))
            ProgressView(value: Double(masteredCount), total: Double(max(1, words.count)))
                .tint(progress.theme.success)
                .frame(minWidth: 38, maxWidth: 140)
                .accessibilityLabel("本阶掌握进度")
        }
        Label("得分 \(correct) / \(answered)", systemImage: "star")
            .font(.caption.weight(.semibold)).foregroundStyle(progress.theme.mutedInk)
        if !usesQueue && !untilMastered {
            Label("连击 \(answerRun.combo)", systemImage: "bolt.fill")
                .font(.caption.weight(.semibold)).foregroundStyle(progress.theme.reminder)
        }
    }

    private func questionPrompt(_ target: StudyWord) -> some View {
        StudyCard(highlighted: kind != .meaning) {
            switch kind {
            case .listening:
                StudySectionTitle("听发音，选择词义")
                PronunciationButton(hebrew: target.hebrew,
                                    title: "播放题目", prominent: true, bundledOnly: true, allowDownloadedRecording: true)
            case .spelling:
                Label(target.meaningZh, systemImage: "pencil").font(.headline)
                WordSpellingHintButton(hint: target.transliteration,
                                       resetID: "\(target.id)-\(answered)-\(reviewIndex)") {
                    peekedSpellingHint = true
                }
                Text("可输入带点写法或无点全拼").font(.caption).foregroundStyle(progress.theme.mutedInk)
            case .meaning:
                StudySectionTitle("这个单词是什么意思？")
                HStack {
                    Spacer(minLength: 0)
                    HebrewText(text: content.meaningPrompt(for: target, showNiqqud: showNiqqud), size: 52, style: .largeTitle)
                    Spacer(minLength: 0)
                    PronunciationButton(hebrew: target.hebrew, iconOnly: true)
                }
            }
        }
    }

    private func feedback(_ target: StudyWord, correct: Bool) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            StudyQuizFeedback(correct: correct,
                              solution: kind == .spelling ? "\(target.hebrew) · \(target.hebrewUnpointed)" : "\(target.hebrew) · \(target.meaningZh)",
                              response: kind == .spelling ? spelling : options.first { $0.id == selectedOption }?.meaningZh,
                              explanation: "\(target.transliteration) · \(target.partOfSpeech)",
                              combo: usesQueue && !isRetryAnswer ? answerRun.combo : 0,
                              spellingComparison: kind == .spelling && !correct ? target.spellingComparison(for: spelling) : nil)
            if kind == .spelling {
                PronunciationButton(hebrew: target.hebrew, title: "听正确发音")
            }
            if reviewing && !correct && requeuedThisTurn {
                StudyNotice(title: "已加入本轮末尾再练一次", symbol: "arrow.counterclockwise", reminder: true)
            }
            if untilMastered && correct && progress.effectiveWordMastery(target.id) == .mastered {
                StudyNotice(title: "已牢记，已移出本轮测试", symbol: "checkmark.seal.fill")
            }
            if let schedule = progress.schedule[target.id] {
                if reviewing && isRetryAnswer {
                    StudyNotice(title: "已记录本轮补练", symbol: "calendar.badge.checkmark")
                } else {
                    StudyProficiencyCard(
                        proficiency: progress.wordProficiency(target.id),
                        schedule: schedule,
                        mastery: progress.effectiveWordMastery(target.id)
                    )
                }
            }
        }
    }

    @ViewBuilder private var quizAction: some View {
        if showsSummary {
            primaryButton("完成", symbol: "checkmark") { dismiss() }
        } else if target == nil {
            primaryButton("返回", symbol: "chevron.backward") { dismiss() }
        } else if result != nil {
            let finishing = (usesQueue && reviewIndex + 1 >= queue.count)
                || (untilMastered && remainingMasteryWords.isEmpty)
            primaryButton(finishing ? (untilMastered ? "查看本阶结果" : "查看本组结果") : "下一题",
                          symbol: "arrow.right", learningAction: true) {
                if finishing { showsSummary = true }
                else {
                    if usesQueue { reviewIndex += 1 }
                    next(play: true)
                }
            }
        } else {
            let isRetry = target.map { requeuedIds.contains($0.id) } ?? false
            let buttonTitle = isRetry ? "提交补练" : "提交并记录复习"
            primaryButton(reviewing ? buttonTitle : "确认答案",
                          symbol: "checkmark", learningAction: true, action: confirm)
                .disabled(kind == .spelling ? spelling.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty : selectedOption == nil)
        }
    }

    private var summary: some View {
        let allMastered = untilMastered && remainingMasteryWords.isEmpty
        let title = reviewing ? "完成到期复习" : (mistakePractice ? "完成错题练习" : (allMastered ? "本阶单词已全部记住" : "完成练习"))
        let message: String? = if allMastered {
            studyL10n("本阶 %lld 个高频词均已牢记。", words.count)
        } else if untilMastered {
            studyL10n("已牢记 %lld / %lld 词，可随时继续巩固。", max(0, words.count - remainingMasteryWords.count), words.count)
        } else {
            nil
        }
        return StudyQuizSummary(title: title, correct: correct, answered: answered, message: message)
    }

    private func primaryButton(_ title: String, symbol: String, learningAction: Bool = false, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Label(title, systemImage: symbol).frame(maxWidth: .infinity)
        }
        .buttonStyle(StudyButtonStyle(prominent: !learningAction, learningAction: learningAction))
    }

    private func confirm() {
        guard let target, result == nil else { return }
        let success: Bool
        if kind == .spelling {
            guard !spelling.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty else { return }
            success = target.acceptsSpelling(spelling)
        } else {
            guard let selectedOption else { return }
            success = selectedOption == target.id
        }
        result = success
        answered += 1
        if success { correct += 1 }
        if reviewing {
            isRetryAnswer = requeuedIds.contains(target.id)
            if kind == .spelling && success && peekedSpellingHint {
                progress.completeReview(target.id, grade: .hard, mistakeKind: .spelling, isRetry: isRetryAnswer)
            } else {
                progress.completeReview(target.id, correct: success, mistakeKind: kind == .spelling ? .spelling : .meaning,
                                        isRetry: isRetryAnswer)
            }
            if !success && requeuedIds.insert(target.id).inserted {
                queue.append(target)
                requeuedThisTurn = true
            }
        } else {
            progress.recordWordPractice(target.id, correct: success)
        }
        answerRun.record(correct: success, in: progress, isRetry: isRetryAnswer)
        audio.playFeedback(success ? .correct : .wrong, scope: audioScope)
    }

    private func next(play: Bool) {
        answerRun.clearCelebration()
        let source = usesQueue ? queue : (untilMastered ? remainingMasteryWords : words)
        let pool = switch kind {
        case .spelling: usesQueue ? source : source.filter(\.canPracticeSpelling)
        case .listening: source.filter { content.audio[$0.hebrew] != nil || audio.hasDownloadedRecording(for: $0.hebrew) }
        case .meaning: source
        }
        if usesQueue {
            target = pool.indices.contains(reviewIndex) ? pool[reviewIndex] : nil
        } else {
            let others = pool.filter { $0.id != target?.id }
            let activePool = others.isEmpty ? pool : others
            target = progress.weightedRandom(from: activePool, weight: { progress.quizWeight(forWord: $0.id) })
        }
        result = nil
        selectedOption = nil
        spelling = ""
        peekedSpellingHint = false
        requeuedThisTurn = false
        isRetryAnswer = false
        guard let target else { return }
        if kind != .spelling {
            options = ([target] + content.distractors(for: target, listening: kind == .listening)).shuffled()
        }
        if kind == .listening, play {
            audio.speak(target.hebrew, rate: progress.speechRate, bundledOnly: true, allowDownloadedRecording: true, scope: audioScope)
        }
    }
}

struct WordSpellingHintButton: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let hint: String
    let resetID: String
    var onReveal: (() -> Void)? = nil
    @State private var isRevealed = false

    var body: some View {
        if !hint.isEmpty {
            Button {
                let revealing = !isRevealed
                withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.18)) {
                    isRevealed.toggle()
                }
                if revealing { onReveal?() }
            } label: {
                if isRevealed {
                    Label("提示 · \(hint)", systemImage: "lightbulb.fill")
                        .font(.caption.weight(.medium))
                        .foregroundStyle(progress.theme.accent)
                } else {
                    Label("提示", systemImage: "lightbulb")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            .padding(.horizontal, 10)
            .padding(.vertical, 6)
            .background(
                isRevealed ? progress.theme.highlightedSurface : progress.theme.insetSurface,
                in: Capsule()
            )
            .overlay {
                Capsule()
                    .strokeBorder(
                        isRevealed ? progress.theme.accent.opacity(0.35) : progress.theme.outline.opacity(0.6),
                        lineWidth: 1
                    )
            }
            .contentShape(Capsule())
            .buttonStyle(.plain)
            .onChange(of: resetID) { _, _ in
                isRevealed = false
            }
        }
    }
}

struct WordSpellingInput: View {
    private static let keyboardKeys = [
        "א", "ב", "ג", "ד", "ה", "ו", "ז",
        "ח", "ט", "י", "כ", "ל", "מ", "נ",
        "ס", "ע", "פ", "צ", "ק", "ר", "ש",
        "ת", "ך", "ם", "ן", "ף", "ץ", "׳",
    ]
    private static let columns = Array(repeating: GridItem(.flexible(), spacing: 5), count: 7)

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @AppStorage("alef.spellingSystemKeyboard.v1") private var usesSystemKeyboard = false
    let wordId: String
    @Binding var spelling: String
    let submitted: Bool
    let onSubmit: () -> Void
    @FocusState private var inputFocused: Bool

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            StudyCard {
                if !submitted && usesSystemKeyboard {
                    HStack(spacing: 8) {
                        TextField("输入希伯来语单词", text: $spelling)
                            .font(.title2)
                            .autocorrectionDisabled()
                            .textInputAutocapitalization(.never)
                            .focused($inputFocused)
                            .submitLabel(.done)
                            .onSubmit(onSubmit)
                            .multilineTextAlignment(.leading)
                            .frame(minHeight: 48)
                            .environment(\.layoutDirection, .rightToLeft)
                        if !spelling.isEmpty {
                            clearButton
                        }
                    }
                } else if !submitted {
                    HStack(spacing: 8) {
                        if spelling.isEmpty {
                            Text("点选下方希伯来字母拼写")
                                .font(.subheadline)
                                .foregroundStyle(progress.theme.mutedInk)
                                .frame(maxWidth: .infinity, minHeight: 48)
                        } else {
                            HebrewText(text: spelling, size: 38, style: .title)
                                .frame(maxWidth: .infinity, minHeight: 48, alignment: .trailing)
                            clearButton
                        }
                    }
                } else if spelling.isEmpty {
                    Text("未输入内容")
                        .foregroundStyle(progress.theme.mutedInk)
                        .frame(maxWidth: .infinity, minHeight: 52)
                } else {
                    HebrewText(text: spelling, size: 44, style: .largeTitle)
                        .frame(maxWidth: .infinity, minHeight: 52)
                        .textSelection(.enabled)
                }
            }

            if !submitted {
                if !usesSystemKeyboard {
                    VStack(spacing: 6) {
                        LazyVGrid(columns: Self.columns, spacing: 5) {
                            ForEach(Self.keyboardKeys, id: \.self) { key in
                                Button {
                                    audio.playSelectionHaptic()
                                    spelling.append(key)
                                } label: {
                                    HebrewText(text: key, size: 22)
                                        .frame(maxWidth: .infinity, minHeight: 44)
                                        .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                                }
                                .buttonStyle(.plain)
                                .accessibilityLabel(key)
                            }
                        }
                        .environment(\.layoutDirection, .rightToLeft)

                        HStack(spacing: 6) {
                            Button {
                                audio.playSelectionHaptic()
                                spelling.append(" ")
                            } label: {
                                Text("空格")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(progress.theme.ink)
                                    .frame(maxWidth: .infinity, minHeight: 44)
                                    .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                            }
                            .buttonStyle(.plain)

                            Button {
                                guard !spelling.isEmpty else { return }
                                audio.playSelectionHaptic()
                                spelling.removeLast()
                            } label: {
                                Label("退格", systemImage: "delete.left")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(spelling.isEmpty ? progress.theme.mutedInk : progress.theme.ink)
                                    .frame(maxWidth: .infinity, minHeight: 44)
                                    .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                            }
                            .buttonStyle(.plain)
                            .disabled(spelling.isEmpty)

                            Button {
                                guard !spelling.isEmpty else { return }
                                audio.playSelectionHaptic()
                                spelling = ""
                            } label: {
                                Label("清空", systemImage: "trash")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(spelling.isEmpty ? progress.theme.mutedInk : progress.theme.ink)
                                    .frame(maxWidth: .infinity, minHeight: 44)
                                    .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                            }
                            .buttonStyle(.plain)
                            .disabled(spelling.isEmpty)
                        }
                    }
                    .padding(8)
                    .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                }

                Button {
                    audio.playSelectionHaptic()
                    usesSystemKeyboard.toggle()
                    inputFocused = usesSystemKeyboard && !submitted
                } label: {
                    Label(usesSystemKeyboard ? "切回屏内希伯来键盘" : "切换系统键盘", systemImage: "globe")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(progress.theme.mutedInk)
                        .padding(.horizontal, 12)
                        .frame(minHeight: 44)
                        .background(progress.theme.insetSurface, in: Capsule())
                }
                .buttonStyle(.plain)
            }
        }
        .onAppear {
            if !submitted && usesSystemKeyboard { inputFocused = true }
        }
        .onChange(of: wordId) { _, _ in
            inputFocused = !submitted && usesSystemKeyboard
        }
        .onChange(of: submitted) { _, done in
            inputFocused = !done && usesSystemKeyboard
        }
    }

    private var clearButton: some View {
        Button {
            spelling = ""
        } label: {
            Image(systemName: "xmark.circle.fill")
                .foregroundStyle(progress.theme.mutedInk)
                .frame(width: 44, height: 44)
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("清空输入")
    }
}

private struct StudyPaginatedWords<Row: View>: View {
    @Environment(StudyProgress.self) private var progress
    @State private var displayLimit = 40
    let words: [StudyWord]
    let filters: [String]
    var gridMinimumWidth: CGFloat?
    @ViewBuilder let row: (StudyWord) -> Row

    var body: some View {
        Group {
            if let gridMinimumWidth {
                LazyVGrid(columns: [GridItem(.adaptive(minimum: gridMinimumWidth), spacing: 8)], spacing: 8) {
                    rows
                }
            } else {
                LazyVStack(spacing: 7) {
                    rows
                }
            }
            if displayLimit < words.count {
                HStack(spacing: 8) {
                    ProgressView().controlSize(.small)
                    Text("正在加载更多… (\(displayLimit)/\(words.count))")
                        .font(.caption.weight(.medium))
                        .foregroundStyle(progress.theme.mutedInk)
                        .monospacedDigit()
                }
                .frame(maxWidth: .infinity, minHeight: 40)
            }
        }
        .onChange(of: filters) { _, _ in displayLimit = 40 }
    }

    private var rows: some View {
        let limit = displayLimit
        let visibleWords = words.prefix(limit)
        let lastID = visibleWords.last?.id
        return ForEach(visibleWords) { word in
            row(word)
                .onAppear {
                    guard word.id == lastID, displayLimit == limit, limit < words.count else { return }
                    displayLimit = min(words.count, limit + 40)
                }
        }
    }
}

private struct TopicPackDetailView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize
    let pack: StudyWordPack
    let content: StudyContent
    @Binding var showNiqqud: Bool
    @Binding var showCursive: Bool

    @State private var searchQuery = ""
    @State private var selectedSubcategory: String? = nil
    @State private var sortByFrequency = true
    @State private var unmasteredOnly = false

    private var packWords: [StudyWord] {
        content.words(inPack: pack.id)
    }

    private var scopedPackWords: [StudyWord] {
        guard let selectedSubcategory else { return packWords }
        return packWords.filter { $0.matchesTopic(selectedSubcategory) }
    }

    private func filteredWords(from words: [StudyWord]) -> [StudyWord] {
        let query = searchQuery.trimmingCharacters(in: .whitespacesAndNewlines)
        let unpointedQuery = withoutHebrewMarks(query)
        let base = words.filter { word in
            guard !unmasteredOnly || progress.effectiveWordMastery(word.id) != .mastered else { return false }
            if query.isEmpty { return true }
            let searchable = [word.hebrew, word.hebrewUnpointed, word.transliteration, word.meaningZh, word.root ?? "", word.ipa]
                + (word.alternateSpellings ?? [])
            return searchable.contains { $0.localizedStandardContains(query) }
                || (!unpointedQuery.isEmpty && word.hebrewUnpointed.localizedStandardContains(unpointedQuery))
        }
        if sortByFrequency {
            return base.sorted {
                let lhs = ($0.frequencyRank ?? Int.max, $0.frequency.rank, $0.hebrewUnpointed)
                let rhs = ($1.frequencyRank ?? Int.max, $1.frequency.rank, $1.hebrewUnpointed)
                return lhs < rhs
            }
        }
        return base
    }

    var body: some View {
        let allWords = scopedPackWords
        let words = filteredWords(from: allWords)
        let masteredCount = allWords.reduce(into: 0) { count, word in
            if progress.effectiveWordMastery(word.id) == .mastered { count += 1 }
        }
        let ratio = allWords.isEmpty ? 0.0 : Double(masteredCount) / Double(allWords.count)
        let favorites = Set(progress.favorites)
        let pinned = progress.isWordPackPinned(pack.id)
        let isDailyTarget = progress.dailyVocabularyPackId == pack.id

        StudyPage(keyboardDismissMode: .immediately) {
            StudyCard(highlighted: true) {
                HStack(alignment: .top, spacing: 12) {
                    Image(systemName: pack.symbol)
                        .font(.title3.weight(.semibold))
                        .foregroundStyle(progress.theme.accent)
                        .frame(width: 42, height: 42)
                        .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    VStack(alignment: .leading, spacing: 4) {
                        Text(LocalizedStringKey(pack.title))
                            .font(.headline)
                            .foregroundStyle(progress.theme.ink)
                        Text(LocalizedStringKey(pack.subtitle))
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 0)
                    Text("\(masteredCount)/\(allWords.count)")
                        .font(.subheadline.weight(.bold))
                        .monospacedDigit()
                        .foregroundStyle(progress.theme.accent)
                }
                GeometryReader { geo in
                    ZStack(alignment: .leading) {
                        Capsule().fill(progress.theme.insetSurface)
                        Capsule()
                            .fill(progress.theme.accent)
                            .frame(width: max(0, geo.size.width * ratio))
                    }
                }
                .frame(height: 6)
                HStack(spacing: 8) {
                    StudyPackPinButton(pack: pack, content: content) {
                        Label(LocalizedStringKey(pinned ? "已固定到单词页" : "固定到单词页"), systemImage: pinned ? "pin.fill" : "pin")
                            .font(.caption.weight(.semibold))
                            .frame(maxWidth: .infinity, minHeight: 38)
                    }
                    .buttonStyle(StudyButtonStyle(selected: pinned))
                    Button {
                        let nextPackId: String? = isDailyTarget ? nil : pack.id
                        let nextWords = content.dailyVocabularyWords(in: progress, packId: nextPackId)
                        progress.setDailyVocabularyPack(nextPackId, words: nextWords)
                    } label: {
                        Label(LocalizedStringKey(isDailyTarget ? "今日记词学习中" : "设为今日记词"),
                              systemImage: isDailyTarget ? "calendar.badge.checkmark" : "calendar.badge.plus")
                            .font(.caption.weight(.semibold))
                            .frame(maxWidth: .infinity, minHeight: 38)
                    }
                    .buttonStyle(StudyButtonStyle(selected: isDailyTarget))
                }
                if !allWords.isEmpty {
                    HStack(spacing: 8) {
                        NavigationLink {
                            WordQuizView(content: content, words: allWords, kind: .meaning)
                        } label: {
                            Label("释义测验", systemImage: "text.book.closed")
                                .font(.caption.weight(.semibold))
                                .frame(maxWidth: .infinity, minHeight: 38)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: true))
                        NavigationLink {
                            WordQuizView(content: content, words: allWords, kind: .listening)
                        } label: {
                            Label("听力", systemImage: "ear")
                                .font(.caption.weight(.semibold))
                                .frame(maxWidth: .infinity, minHeight: 38)
                        }
                        .buttonStyle(StudyButtonStyle())
                        NavigationLink {
                            WordQuizView(content: content, words: allWords, kind: .spelling)
                        } label: {
                            Label("拼写", systemImage: "pencil")
                                .font(.caption.weight(.semibold))
                                .frame(maxWidth: .infinity, minHeight: 38)
                        }
                        .buttonStyle(StudyButtonStyle())
                    }
                }
            }

            if !pack.subcategories.isEmpty {
                let topics = content.wordTopics.isEmpty ? pack.subcategories : content.wordTopics(in: packWords)
                let counts = Dictionary(grouping: packWords, by: { $0.topic ?? $0.category }).mapValues(\.count)
                ScrollView(.horizontal) {
                    HStack(spacing: 6) {
                        togglePill(studyL10n("全部 (%lld)", packWords.count), active: selectedSubcategory == nil) {
                            selectedSubcategory = nil
                        }
                        ForEach(topics) { sub in
                            let subCount = counts[sub.id, default: 0]
                            let isSelected = selectedSubcategory == sub.id
                            togglePill("\(sub.shortTitle) \(subCount)", symbol: sub.symbol, active: isSelected) {
                                selectedSubcategory = isSelected ? nil : sub.id
                            }
                        }
                    }
                }
                .scrollIndicators(.hidden)
            }

            HStack(spacing: 9) {
                Image(systemName: "magnifyingglass").foregroundStyle(progress.theme.mutedInk).accessibilityHidden(true)
                TextField(studyL10n("在「%@」中搜索", studyL10n(pack.title)), text: $searchQuery)
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .submitLabel(.search)
                if !searchQuery.isEmpty {
                    Button { searchQuery = "" } label: {
                        Image(systemName: "xmark.circle.fill")
                            .foregroundStyle(progress.theme.mutedInk)
                            .frame(width: 44, height: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("清除搜索")
                }
            }
            .padding(.horizontal, 14)
            .frame(minHeight: 44)
            .background(progress.theme.cardSurface, in: Capsule())
            .overlay {
                Capsule()
                    .strokeBorder(progress.theme.outline.opacity(0.8), lineWidth: 1)
                    .allowsHitTesting(false)
            }

            ScrollView(.horizontal) {
                HStack(spacing: 6) {
                    togglePill(sortByFrequency ? "高频优先" : "默认顺序", symbol: "arrow.up.arrow.down", active: sortByFrequency) {
                        sortByFrequency.toggle()
                    }
                    togglePill("仅看未掌握", symbol: "circle.dashed", active: unmasteredOnly) {
                        unmasteredOnly.toggle()
                    }
                    togglePill(showNiqqud ? "● 元音点" : "○ 元音点", active: showNiqqud) {
                        showNiqqud.toggle()
                    }
                    togglePill("手写体", symbol: "pencil.tip", active: showCursive) {
                        showCursive.toggle()
                    }
                }
            }
            .scrollIndicators(.hidden)

            Text("共 \(words.count) 词")
                .font(.caption.weight(.medium))
                .foregroundStyle(progress.theme.mutedInk)

            if words.isEmpty {
                ContentUnavailableView("没有匹配的单词", systemImage: "magnifyingglass")
            } else {
                StudyPaginatedWords(words: words, filters: [searchQuery, selectedSubcategory ?? "", String(unmasteredOnly)]) { word in
                    packWordRow(word, favorite: favorites.contains(word.id), mastery: progress.effectiveWordMastery(word.id))
                }
            }
        }
        .studyDetail(pack.title, showsTabBar: true)
        .loadsOfflineAudioPack(pack.offlineAudioPackID)
    }

    private func togglePill(_ label: String, symbol: String? = nil, active: Bool, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            Group {
                if let symbol {
                    Label(LocalizedStringKey(label), systemImage: symbol)
                } else {
                    Text(LocalizedStringKey(label))
                }
            }
            .font(.caption.weight(.semibold))
            .foregroundStyle(active ? Color.white : progress.theme.ink)
            .padding(.horizontal, 12)
            .frame(minHeight: 36)
            .background(active ? progress.theme.primaryButton : progress.theme.insetSurface, in: Capsule())
            .contentShape(Capsule())
        }
        .buttonStyle(.plain)
        .accessibilityAddTraits(active ? .isSelected : [])
    }

    private func packWordRow(_ word: StudyWord, favorite: Bool, mastery: Mastery) -> some View {
        let proficiency = progress.wordProficiency(word.id)
        let tint = proficiency > 0 ? StudyProficiencyStyle.color(for: proficiency) : progress.theme.mutedInk
        let surface = proficiency > 0 ? tint.opacity(0.14) : progress.theme.insetSurface
        return StudyCard(padding: 7) {
            HStack(spacing: 0) {
                VStack(spacing: 3) {
                    Image(systemName: mastery.symbol).font(.subheadline)
                    Text(LocalizedStringKey(mastery.title)).font(.caption2.weight(.semibold))
                }
                .foregroundStyle(tint)
                .padding(.horizontal, 6)
                .frame(minWidth: 46, minHeight: 46)
                .background(surface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))

                NavigationLink {
                    WordDetailView(word: word, content: content, showNiqqud: showNiqqud, showCursive: showCursive)
                } label: {
                    HStack(spacing: 6) {
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 5) {
                                if sortByFrequency, let rank = word.frequencyRank {
                                    Text("#\(rank)")
                                        .font(.caption2.weight(.bold))
                                        .monospacedDigit()
                                        .foregroundStyle(progress.theme.accent)
                                        .padding(.horizontal, 5)
                                        .padding(.vertical, 2)
                                        .background(progress.theme.highlightedSurface, in: Capsule())
                                }
                                Text(word.transliteration)
                                    .font(.subheadline.weight(.semibold))
                                    .foregroundStyle(progress.theme.ink)
                                    .lineLimit(1)
                            }
                            Text(word.meaningZh)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                                .lineLimit(1)
                        }
                        Spacer(minLength: 4)
                        HebrewText(text: showNiqqud ? word.hebrew : word.hebrewUnpointed,
                                   cursive: showCursive, size: 28)
                            .lineLimit(2)
                            .minimumScaleFactor(0.75)
                    }
                    .padding(.leading, 8)
                    .frame(maxWidth: .infinity, minHeight: 46, alignment: .leading)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .studyCopyMenu(showNiqqud ? word.hebrew : word.hebrewUnpointed)

                PronunciationButton(hebrew: word.hebrew, iconOnly: true, title: studyL10n("播放%@的发音", word.meaningZh))
                Button { progress.toggleFavorite(word.id) } label: {
                    Image(systemName: favorite ? "bookmark.fill" : "bookmark")
                        .frame(width: 44, height: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .foregroundStyle(progress.theme.accent)
                .accessibilityLabel(favorite ? "取消收藏\(word.meaningZh)" : "收藏\(word.meaningZh)")
            }
        }
    }
}

private struct StudyPackManagerView: View {
    @Environment(StudyPurchases.self) private var purchases
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize
    let content: StudyContent
    @Binding var showNiqqud: Bool
    @Binding var showCursive: Bool

    var body: some View {
        let pinnedCount = progress.pinnedWordPackIds.count
        let activeDailyPack = progress.dailyVocabularyPackId.flatMap { content.wordPack(id: $0) }
        StudyPage {
            StudyCard(padding: 12) {
                HStack(spacing: 10) {
                    Image(systemName: "pin.fill")
                        .font(.subheadline)
                        .foregroundStyle(progress.theme.accent)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("已固定 \(pinnedCount) 个学习包到内容库顶部")
                            .font(.subheadline.weight(.semibold))
                        Text(studyL10n("今日记词：%@ · 点按图钉固定，点按卡片进入学习", activeDailyPack.map { studyL10n($0.title) } ?? studyL10n("未选择")))
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 0)
                }
            }
            ForEach(StudyWordPackGroup.allCases) { group in
                let packs = content.wordPacks(in: progress).filter { $0.group == group }
                StudySectionTitle(group.title)
                packGrid(packs)
            }
        }
        .studyDetail("包管理")
    }

    private func packGrid(_ packs: [StudyWordPack]) -> some View {
        let column = GridItem(typeSize.isAccessibilitySize ? .flexible() : .adaptive(minimum: 156), spacing: 8)
        return LazyVGrid(columns: [column], alignment: .leading, spacing: 8) {
            ForEach(packs) { pack in
                let pinned = progress.isWordPackPinned(pack.id)
                let isDailyTarget = pack.kind == .words && progress.dailyVocabularyPackId == pack.id
                let style = progress.theme.packStyle(for: pack)
                StudyCard(padding: 12, spacing: 6) {
                    HStack(spacing: 4) {
                        Label(style.label, systemImage: pack.symbol)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(style.tint)
                            .padding(.horizontal, 7)
                            .padding(.vertical, 5)
                            .background(style.tint.opacity(0.12), in: RoundedRectangle(cornerRadius: 8))
                        Spacer(minLength: 0)
                        StudyPackPinButton(pack: pack, content: content) {
                            Image(systemName: pinned ? "pin.fill" : "pin")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(pinned ? Color.white : progress.theme.mutedInk)
                                .frame(width: 30, height: 30)
                                .background(pinned ? progress.theme.primaryButton : progress.theme.insetSurface, in: Circle())
                                .frame(minWidth: 44, minHeight: 44)
                                .contentShape(Rectangle())
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel(pinned ? studyL10n("取消固定%@", studyL10n(pack.title)) : studyL10n("固定%@到内容库", studyL10n(pack.title)))
                    }
                    NavigationLink {
                        destinationView(for: pack)
                    } label: {
                        packCardContent(pack, tint: style.tint, isDailyTarget: isDailyTarget)
                    }
                    .buttonStyle(.plain)
                }
                .overlay {
                    RoundedRectangle(cornerRadius: 20, style: .continuous)
                        .strokeBorder(style.tint.opacity(isDailyTarget ? 0.85 : 0.35), lineWidth: isDailyTarget ? 2 : 1)
                        .allowsHitTesting(false)
                        .accessibilityHidden(true)
                }
            }
        }
    }

    @ViewBuilder
    private func destinationView(for pack: StudyWordPack) -> some View {
        switch pack.kind {
        case .course:
            StudyCourseHomeView(pack: pack, content: content)
        case .phrases:
            PhrasePackDetailView(pack: pack, content: content, showNiqqud: $showNiqqud, showCursive: $showCursive)
        case .readings:
            ReadingPackDetailView(pack: pack, content: content, showNiqqud: $showNiqqud, showCursive: $showCursive)
        case .words:
            if purchases.hasFullAccess || content.isFreePack(pack) {
                TopicPackDetailView(pack: pack, content: content.edition(hasFullAccess: purchases.hasFullAccess),
                                    showNiqqud: $showNiqqud, showCursive: $showCursive)
            } else {
                StudyPage { StudyWordPackPreview(pack: pack, content: content) }
                    .studyDetail(pack.title, showsTabBar: true)
            }
        }
    }

    @ViewBuilder
    private func packCardContent(_ pack: StudyWordPack, tint: Color, isDailyTarget: Bool) -> some View {
        VStack(alignment: .leading, spacing: 8) {
            VStack(alignment: .leading, spacing: 3) {
                HStack(spacing: 4) {
                    Text(LocalizedStringKey(pack.title))
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                        .fixedSize(horizontal: false, vertical: true)
                    if !purchases.hasFullAccess && !content.isFreePack(pack) {
                        Image(systemName: "lock").accessibilityLabel("完整版")
                    }
                    if isDailyTarget {
                        Text("今日")
                            .font(.caption2.weight(.bold))
                            .fixedSize()
                            .foregroundStyle(progress.theme.accent)
                            .padding(.horizontal, 5)
                            .padding(.vertical, 2)
                            .background(progress.theme.highlightedSurface, in: Capsule())
                    }
                }
                Text(LocalizedStringKey(pack.subtitle))
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .lineLimit(2)
            }
            switch pack.kind {
            case .course:
                let summaries = content.courseSummaries(forPack: pack)
                let totalLessons = summaries.reduce(0) { $0 + $1.lessonCount }
                let completed = progress.totalCompletedCourseLessons(in: summaries)
                let stageLabel = pack.courseStageCodes.joined(separator: " · ")
                let ratio = totalLessons == 0 ? 0.0 : Double(completed) / Double(totalLessons)
                VStack(alignment: .leading, spacing: 4) {
                    GeometryReader { geo in
                        ZStack(alignment: .leading) {
                            Capsule().fill(progress.theme.insetSurface)
                            Capsule()
                                .fill(tint)
                                .frame(width: max(0, geo.size.width * ratio))
                        }
                    }
                    .frame(height: 5)
                    HStack {
                        Text(stageLabel)
                        Spacer(minLength: 0)
                        if totalLessons > 0 {
                            Text("已学 \(completed)/\(totalLessons)")
                        } else {
                            Text("即将上线")
                        }
                    }
                    .font(.caption2.weight(.medium))
                    .monospacedDigit()
                    .foregroundStyle(progress.theme.mutedInk)
                }
            case .phrases:
                let favorites: [String] = progress.read("alef.native.phraseFavorites.v1", default: [])
                HStack {
                    Text("\(content.phrases.count) 句")
                    Spacer(minLength: 0)
                    Text("收藏 \(favorites.count)")
                }
                .font(.caption2.weight(.medium))
                .monospacedDigit()
                .foregroundStyle(progress.theme.mutedInk)
            case .readings:
                HStack {
                    Text("\(content.readings.count) 篇短文")
                    Spacer(minLength: 0)
                    Text("含朗读与理解")
                }
                .font(.caption2.weight(.medium))
                .monospacedDigit()
                .foregroundStyle(progress.theme.mutedInk)
            case .words:
                let packWords = content.edition(hasFullAccess: purchases.hasFullAccess || !content.isFreePack(pack))
                    .words(inPack: pack.id)
                let mastered = packWords.reduce(into: 0) { count, word in
                    if progress.effectiveWordMastery(word.id) == .mastered { count += 1 }
                }
                let ratio = packWords.isEmpty ? 0.0 : Double(mastered) / Double(packWords.count)
                VStack(alignment: .leading, spacing: 4) {
                    GeometryReader { geo in
                        ZStack(alignment: .leading) {
                            Capsule().fill(progress.theme.insetSurface)
                            Capsule()
                                .fill(tint)
                                .frame(width: max(0, geo.size.width * ratio))
                        }
                    }
                    .frame(height: 5)
                    HStack {
                        Text("\(packWords.count) 词")
                        Spacer(minLength: 0)
                        Text("已掌握 \(mastered)")
                    }
                    .font(.caption2.weight(.medium))
                    .monospacedDigit()
                    .foregroundStyle(progress.theme.mutedInk)
                }
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .contentShape(Rectangle())
    }
}

private struct StudyWordPackPreview: View {
    let pack: StudyWordPack
    let content: StudyContent

    var body: some View {
        let words = content.edition(hasFullAccess: true).words(inPack: pack.id)
        StudyCard {
            StudySectionTitle(studyL10n(pack.title))
            Text(studyL10n("%@ · %lld 词", studyL10n(pack.subtitle), words.count)).font(.subheadline)
            ForEach(words.prefix(3)) { word in
                HStack {
                    HebrewText(text: word.hebrew, size: 24)
                    Text(word.meaningZh).font(.subheadline)
                    Spacer()
                    PronunciationButton(hebrew: word.hebrew, iconOnly: true)
                }
            }
            StudyFullEditionLink()
        }
    }
}

private struct PhrasePackDetailView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @State private var audioScope = UUID()
    let pack: StudyWordPack
    let content: StudyContent
    @Binding var showNiqqud: Bool
    @Binding var showCursive: Bool
    @State private var phraseCategory = "all"
    @State private var hidePhraseTranslation = false
    @State private var shadowingPhraseId: String?

    var body: some View {
        let categories = content.phraseCategories.keys.sorted()
        let favorites: [String] = progress.read("alef.native.phraseFavorites.v1", default: [])
        let pinned = progress.isWordPackPinned(pack.id)
        StudyPage(audioScope: audioScope) {
            StudyCard(highlighted: true, padding: 12) {
                HStack(spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(LocalizedStringKey(pack.title)).font(.headline)
                        Text(studyL10n("%lld 句情景表达 · %@", content.phrases.count, studyL10n(pack.subtitle)))
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 0)
                    StudyPackPinButton(pack: pack, content: content) {
                        Label(LocalizedStringKey(pinned ? "已固定" : "固定"), systemImage: pinned ? "pin.fill" : "pin")
                            .font(.caption.weight(.semibold))
                    }
                    .buttonStyle(StudyButtonStyle(selected: pinned))
                }
            }
            ScrollView(.horizontal) {
                HStack(spacing: 6) {
                    scopeButton("全部场景", key: "all")
                    scopeButton("收藏", key: "favorites")
                    ForEach(categories, id: \.self) { key in
                        scopeButton(content.phraseCategories[key]?.label ?? key, key: key)
                    }
                }
            }
            .scrollIndicators(.hidden)
            Menu {
                Toggle("隐藏中文，自测释义", isOn: $hidePhraseTranslation)
                Toggle("显示元音点", isOn: $showNiqqud)
                Toggle("手写体", isOn: $showCursive)
            } label: {
                Label("短语显示", systemImage: "textformat").frame(minHeight: 44)
            }
            .buttonStyle(StudyButtonStyle())
            let phrases = content.phrases.filter { phrase in
                phraseCategory == "all" || phrase.scenario == phraseCategory
                    || (phraseCategory == "favorites" && favorites.contains(phrase.id))
            }
            if phrases.isEmpty {
                ContentUnavailableView("还没有收藏短语", systemImage: "bookmark")
            }
            LazyVStack(spacing: 9) {
                ForEach(phrases) { phrase in
                    let saved = favorites.contains(phrase.id)
                    let isShadowing = shadowingPhraseId == phrase.id
                    let displayedPhrase = showNiqqud ? phrase.hebrew : phrase.hebrewUnpointed
                    StudyCard {
                        VStack(alignment: .trailing, spacing: 4) {
                            HebrewText(text: displayedPhrase,
                                       cursive: showCursive, size: 34, style: .title)
                            Text(phrase.transliteration).font(.subheadline).foregroundStyle(progress.theme.mutedInk)
                            if !hidePhraseTranslation {
                                Text(phrase.meaningZh).font(.headline)
                            }
                        }
                        .multilineTextAlignment(.trailing)
                        .frame(maxWidth: .infinity, alignment: .trailing)
                        if !hidePhraseTranslation, let note = phrase.note {
                            Text(note).font(.footnote).foregroundStyle(progress.theme.mutedInk)
                        }
                        HStack(spacing: 4) {
                            PronunciationButton(hebrew: phrase.hebrew, iconOnly: true, title: "播放短语原音")
                            Menu {
                                Button("慢速播放（0.68×）", systemImage: "tortoise") {
                                    audio.speak(phrase.hebrew, rate: 0.68, scope: audioScope)
                                }
                                Button(LocalizedStringKey(isShadowing ? "收起跟读" : "跟读"), systemImage: "mic") {
                                    shadowingPhraseId = isShadowing ? nil : phrase.id
                                }
                            } label: {
                                Image(systemName: "ellipsis.circle")
                                    .frame(width: 44, height: 44)
                                    .contentShape(Rectangle())
                            }
                            .accessibilityLabel("短语播放与跟读选项")
                            StudyCopyButton(text: displayedPhrase, iconOnly: true)
                            Spacer(minLength: 0)
                            Button {
                                let updated = saved ? favorites.filter { $0 != phrase.id } : favorites + [phrase.id]
                                progress.write(updated, for: "alef.native.phraseFavorites.v1")
                            } label: {
                                Image(systemName: saved ? "bookmark.fill" : "bookmark")
                                    .frame(width: 44, height: 44)
                                    .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel(saved ? "取消收藏短语" : "收藏短语")
                        }
                        .foregroundStyle(progress.theme.accent)
                        if isShadowing {
                            ShadowingPracticeCard(hebrew: phrase.hebrew, title: "跟读短句")
                        }
                    }
                }
            }
        }
        .studyDetail(pack.title)
        .loadsOfflineAudioPack(pack.offlineAudioPackID)
    }

    private func scopeButton(_ title: String, key: String) -> some View {
        Button(title) { phraseCategory = key }
            .buttonStyle(StudyButtonStyle(selected: phraseCategory == key))
            .accessibilityAddTraits(phraseCategory == key ? .isSelected : [])
    }
}

private struct ReadingPackDetailView: View {
    @Environment(StudyProgress.self) private var progress
    let pack: StudyWordPack
    let content: StudyContent
    @Binding var showNiqqud: Bool
    @Binding var showCursive: Bool

    var body: some View {
        let pinned = progress.isWordPackPinned(pack.id)
        StudyPage {
            StudyCard(highlighted: true, padding: 12) {
                HStack(spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text(LocalizedStringKey(pack.title)).font(.headline)
                        Text(studyL10n("%lld 篇短文 · %@", content.readings.count, studyL10n(pack.subtitle)))
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 0)
                    StudyPackPinButton(pack: pack, content: content) {
                        Label(LocalizedStringKey(pinned ? "已固定" : "固定"), systemImage: pinned ? "pin.fill" : "pin")
                            .font(.caption.weight(.semibold))
                    }
                    .buttonStyle(StudyButtonStyle(selected: pinned))
                }
            }
            StudyReadingLibrary(content: content, showNiqqud: $showNiqqud, showCursive: $showCursive)
        }
        .studyDetail(pack.title, showsTabBar: true)
        .loadsOfflineAudioPack(pack.offlineAudioPackID)
    }
}

// MARK: - 已学习单词查看界面
struct LearnedWordsView: View {
    private enum StatusFilter: String, CaseIterable, Identifiable {
        case all, mastered, learning
        var id: Self { self }
    }

    private enum SortMode: String, CaseIterable, Identifiable {
        case due, mastery, alpha
        var id: Self { self }

        var title: String {
            switch self {
            case .due: "按复习紧迫度"
            case .mastery: "按掌握度"
            case .alpha: "按字母"
            }
        }
    }

    @Environment(StudyProgress.self) private var progress
    let content: StudyContent
    @State private var statusFilter: StatusFilter = .all
    @State private var sortMode: SortMode = .due
    @State private var showNiqqud = true
    @State private var openedWordID: String?

    private var allVocabulary: [StudyWord] {
        StudyContent.uniqueVocabulary(content.words)
    }

    private var learnedWords: [StudyWord] {
        allVocabulary.filter { progress.effectiveWordMastery($0.id) != .unlearned }
    }

    private var masteredWords: [StudyWord] {
        learnedWords.filter { progress.effectiveWordMastery($0.id) == .mastered }
    }

    private var learningWords: [StudyWord] {
        learnedWords.filter { progress.effectiveWordMastery($0.id) == .learning }
    }

    private var dueLearnedWords: [StudyWord] {
        let schedule = progress.schedule
        return learnedWords.filter { schedule[$0.id]?.isDue == true }
    }

    private var displayedWords: [StudyWord] {
        let base: [StudyWord] = switch statusFilter {
        case .all: learnedWords
        case .mastered: masteredWords
        case .learning: learningWords
        }
        let schedule = progress.schedule
        switch sortMode {
        case .due:
            return base.sorted { lhs, rhs in
                let lDue = schedule[lhs.id]?.isDue == true
                let rDue = schedule[rhs.id]?.isDue == true
                if lDue != rDue { return lDue }
                let lTime = schedule[lhs.id]?.nextReviewAt ?? Int64.max
                let rTime = schedule[rhs.id]?.nextReviewAt ?? Int64.max
                if lTime != rTime { return lTime < rTime }
                return lhs.hebrewUnpointed < rhs.hebrewUnpointed
            }
        case .mastery:
            return base.sorted { lhs, rhs in
                let lp = progress.wordProficiency(lhs.id)
                let rp = progress.wordProficiency(rhs.id)
                if lp != rp { return lp > rp }
                return lhs.hebrewUnpointed < rhs.hebrewUnpointed
            }
        case .alpha:
            return base.sorted { $0.hebrewUnpointed < $1.hebrewUnpointed }
        }
    }

    var body: some View {
        let total = max(1, allVocabulary.count)
        let learned = learnedWords
        let mastered = masteredWords
        let learning = learningWords
        let due = dueLearnedWords
        let list = displayedWords
        let favorites = Set(progress.favorites)
        let spellingTargets = learned.filter(\.canPracticeSpelling)

        StudyPage(showsScrollToTop: true) {
            StudyHeroCard(spacing: 12) {
                HStack(alignment: .top, spacing: 10) {
                    VStack(alignment: .leading, spacing: 2) {
                        Text("累计已学习词库")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(Color.white.opacity(0.84))
                        HStack(alignment: .firstTextBaseline, spacing: 4) {
                            Text("\(learned.count)")
                                .font(.title.weight(.bold).monospacedDigit())
                            Text("/ \(allVocabulary.count) 词")
                                .font(.caption.weight(.semibold).monospacedDigit())
                                .foregroundStyle(Color.white.opacity(0.84))
                        }
                    }
                    Spacer(minLength: 0)
                    VStack(alignment: .trailing, spacing: 4) {
                        Text("✓ 已掌握 \(mastered.count)")
                            .font(.caption2.weight(.bold).monospacedDigit())
                            .padding(.horizontal, 8)
                            .padding(.vertical, 3)
                            .background(Color.white.opacity(0.22), in: Capsule())
                        Text("◐ 学习中 \(learning.count)")
                            .font(.caption2.weight(.bold).monospacedDigit())
                            .padding(.horizontal, 8)
                            .padding(.vertical, 3)
                            .background(Color.white.opacity(0.16), in: Capsule())
                    }
                }

                VStack(alignment: .leading, spacing: 6) {
                    GeometryReader { geo in
                        let masteredRatio = CGFloat(mastered.count) / CGFloat(total)
                        let learningRatio = CGFloat(learning.count) / CGFloat(total)
                        HStack(spacing: 0) {
                            Rectangle()
                                .fill(Color.green.opacity(0.85))
                                .frame(width: geo.size.width * masteredRatio)
                            Rectangle()
                                .fill(Color.cyan.opacity(0.85))
                                .frame(width: geo.size.width * learningRatio)
                        }
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(Color.white.opacity(0.22))
                        .clipShape(Capsule())
                    }
                    .frame(height: 8)

                    HStack {
                        Text("已掌握 \(Int((Double(mastered.count) / Double(total) * 100).rounded()))% · 学习中 \(Int((Double(learning.count) / Double(total) * 100).rounded()))%")
                            .font(.caption2)
                            .foregroundStyle(Color.white.opacity(0.86))
                        Spacer()
                        Text(due.isEmpty ? studyL10n("✓ 当前无到期词") : studyL10n("%lld 词到期需复习", due.count))
                            .font(.caption2.weight(.semibold))
                            .foregroundStyle(Color.white.opacity(0.95))
                    }
                }

                if !learned.isEmpty {
                    HStack(spacing: 8) {
                        NavigationLink {
                            if due.isEmpty {
                                WordQuizView(content: content, words: learned, kind: .meaning)
                            } else {
                                WordReviewView(content: content, words: due, kind: .meaning)
                            }
                        } label: {
                            Label(due.isEmpty ? studyL10n("巩固练习 (%lld)", learned.count) : studyL10n("立即复习 (%lld)", due.count),
                                  systemImage: due.isEmpty ? "sparkles" : "bolt.fill")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.accent)
                                .frame(maxWidth: .infinity, minHeight: 38)
                                .background(Color.white, in: Capsule())
                        }
                        .buttonStyle(.plain)

                        if !spellingTargets.isEmpty {
                            NavigationLink {
                                WordQuizView(content: content, words: spellingTargets, kind: .spelling)
                            } label: {
                                Label("拼写抽测", systemImage: "pencil")
                                    .font(.caption.weight(.bold))
                                    .foregroundStyle(Color.white)
                                    .padding(.horizontal, 14)
                                    .frame(minHeight: 38)
                                    .background(Color.white.opacity(0.20), in: Capsule())
                                    .overlay {
                                        Capsule().strokeBorder(Color.white.opacity(0.30), lineWidth: 1)
                                    }
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }

            StudySegments(
                title: "掌握状态筛选",
                options: [
                    (StatusFilter.all, "全部已学"),
                    (StatusFilter.mastered, "已掌握"),
                    (StatusFilter.learning, "学习中")
                ],
                selection: $statusFilter
            )

            HStack(spacing: 8) {
                ScrollView(.horizontal) {
                    HStack(spacing: 6) {
                        ForEach(SortMode.allCases) { mode in
                            let active = sortMode == mode
                            Button {
                                sortMode = mode
                            } label: {
                                Text(LocalizedStringKey(mode.title))
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(active ? Color.white : progress.theme.mutedInk)
                                    .padding(.horizontal, 11)
                                    .frame(minHeight: 32)
                                    .background(active ? progress.theme.primaryButton : progress.theme.insetSurface,
                                                in: Capsule())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
                .scrollIndicators(.hidden)

                Text("\(list.count) 词")
                    .font(.caption.monospacedDigit())
                    .foregroundStyle(progress.theme.mutedInk)
            }

            if list.isEmpty {
                ContentUnavailableView {
                    Label("暂无已学习单词", systemImage: "checkmark.circle")
                } description: {
                    Text("在词库、今日记词或复习中学习单词后，这里会自动汇总你的学习进度与 SM-2 复习排程。")
                }
            } else {
                LazyVStack(spacing: 8) {
                    ForEach(list) { word in
                        learnedWordRow(word, favorite: favorites.contains(word.id))
                    }
                }
            }
        }
        .studyDetail("已学习单词", showsTabBar: true)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Button {
                    showNiqqud.toggle()
                } label: {
                    Text(LocalizedStringKey(showNiqqud ? "● 元音点" : "○ 无点"))
                        .font(.caption.weight(.semibold))
                }
            }
        }
        .navigationDestination(item: $openedWordID) { id in
            if let word = content.word(for: id) {
                WordDetailView(word: word, content: content, showNiqqud: showNiqqud, showCursive: progress.showCursive)
            }
        }
    }

    private func learnedWordRow(_ word: StudyWord, favorite: Bool) -> some View {
        let mastery = progress.effectiveWordMastery(word.id)
        let proficiency = progress.wordProficiency(word.id)
        let tint = proficiency > 0 ? StudyProficiencyStyle.color(for: proficiency) : progress.theme.mutedInk
        let schedule = progress.schedule[word.id]
        let dueText = dueLabel(for: schedule)
        let isDue = schedule?.isDue == true

        return StudyCard(padding: 10) {
            HStack(spacing: 10) {
                Menu {
                    ForEach(Mastery.allCases, id: \.self) { level in
                        Button {
                            progress.setWord(word.id, mastery: level)
                        } label: {
                            Label(LocalizedStringKey(level.title), systemImage: level.symbol)
                        }
                    }
                } label: {
                    Image(systemName: mastery.symbol)
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(tint)
                        .frame(width: 38, height: 38)
                        .background(tint.opacity(0.14), in: RoundedRectangle(cornerRadius: 11, style: .continuous))
                        .frame(width: 44, height: 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel("切换\(word.meaningZh)掌握状态")

                Button {
                    openedWordID = word.id
                } label: {
                    VStack(alignment: .leading, spacing: 5) {
                        HStack(alignment: .firstTextBaseline, spacing: 8) {
                            VStack(alignment: .leading, spacing: 2) {
                                Text(word.transliteration)
                                    .font(.subheadline.weight(.bold))
                                    .foregroundStyle(progress.theme.ink)
                                    .lineLimit(1)
                                Text(word.meaningZh)
                                    .font(.caption)
                                    .foregroundStyle(progress.theme.mutedInk)
                                    .lineLimit(1)
                            }
                            Spacer(minLength: 4)
                            HebrewText(text: showNiqqud ? word.hebrew : word.hebrewUnpointed,
                                       cursive: progress.showCursive, size: 26)
                                .lineLimit(1)
                                .minimumScaleFactor(0.75)
                        }
                        HStack(spacing: 6) {
                            Text(LocalizedStringKey(mastery.title))
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(tint)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(tint.opacity(0.14), in: RoundedRectangle(cornerRadius: 6, style: .continuous))
                            Text(dueText)
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(isDue ? progress.theme.reminder : progress.theme.mutedInk)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(isDue ? progress.theme.reminderSurface : progress.theme.insetSurface,
                                            in: RoundedRectangle(cornerRadius: 6, style: .continuous))
                        }
                    }
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .studyCopyMenu(showNiqqud ? word.hebrew : word.hebrewUnpointed)

                VStack(spacing: 2) {
                    PronunciationButton(hebrew: word.hebrew, iconOnly: true, title: studyL10n("播放%@的发音", word.meaningZh))
                    Button {
                        progress.toggleFavorite(word.id)
                    } label: {
                        Image(systemName: favorite ? "bookmark.fill" : "bookmark")
                            .font(.caption)
                            .foregroundStyle(favorite ? progress.theme.reminder : progress.theme.mutedInk)
                            .frame(width: 44, height: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(studyL10n(favorite ? "取消收藏%@" : "收藏%@", word.meaningZh))
                }
            }
        }
    }

    private func dueLabel(for schedule: ReviewSchedule?) -> LocalizedStringKey {
        guard let schedule else { return "已记录学习" }
        if schedule.isDue { return "已到期复习" }
        let days = max(1, Int(ceil(schedule.reviewDate.timeIntervalSinceNow / 86_400)))
        return days == 1 ? "明天复习" : "\(days) 天后复习"
    }
}

// MARK: - 全局内容搜索界面
struct StudyGlobalSearchView: View {
    private enum SearchScope: String, CaseIterable, Identifiable {
        case all, letters, words, phrases, readings, rules
        var id: Self { self }

        var title: String {
            switch self {
            case .all: studyL10n("全部")
            case .letters: studyL10n("字母")
            case .words: studyL10n("单词")
            case .phrases: studyL10n("短语")
            case .readings: studyL10n("阅读")
            case .rules: studyL10n("规则")
            }
        }
    }

    private struct RuleEntry: Identifiable {
        let id: String
        let title: String
        let subtitle: String
        let badge: String
        let keywords: String
    }

    private static let ruleEntries: [RuleEntry] = [
        RuleEntry(id: "sofit", title: "词尾变形 · Sofit", subtitle: "כ מ נ פ צ → ך ם ן ף ץ（5 组词尾形）", badge: "字形", keywords: "sofit 词尾 变形 ך ם ן ף ץ"),
        RuleEntry(id: "begadkefat", title: "达盖什 · Begadkefat", subtitle: "ב כ פ 加点与不加点的硬/软音变化", badge: "发音", keywords: "dagesh 达盖什 begadkefat 硬音 软音"),
        RuleEntry(id: "confusable", title: "易混字母对照", subtitle: "ד/ר、ה/ח/ת、ב/כ 等高频易混字形辨析", badge: "字形", keywords: "易混 对照 辨析 confusable"),
        RuleEntry(id: "guttural", title: "喉音字母规则", subtitle: "א ה ח ע ר 的发音与元音影响", badge: "发音", keywords: "喉音 guttural א ה ח ע ר"),
        RuleEntry(id: "niqqud", title: "元音点 · Niqqud", subtitle: "a / e / i / o / u 与 Shva 名称及读音", badge: "元音", keywords: "niqqud 元音点 kamatz tzere shva"),
        RuleEntry(id: "prefixes", title: "前缀与后缀", subtitle: "定冠词 הַ־、介词 בְּ־、所有格与复数", badge: "语法", keywords: "前缀 后缀 词缀 定冠词 复数 prefix suffix"),
        RuleEntry(id: "binyanim", title: "动词词干 · Binyanim", subtitle: "Pa’al / Pi’el / Hif’il 等核心构词规律", badge: "语法", keywords: "动词 词干 binyanim paal piel hifil"),
        RuleEntry(id: "roots", title: "词根家族 · Shoresh", subtitle: "三辅音词根（如 כ-ת-ב、ש-ל-מ）串联记忆", badge: "词根", keywords: "词根 shoresh 家族 כ-ת-ב ש-ל-מ ס-פ-ר")
    ]

    private static let hotTags = ["שלום", "咖啡", "כ-ת-ב", "Bet", "Dagesh", "词尾", "谢谢"]

    @Environment(StudyProgress.self) private var progress
    let content: StudyContent
    @State private var query = ""
    @State private var scope: SearchScope = .all
    @FocusState private var inputFocused: Bool

    private var trimmedQuery: String { query.trimmingCharacters(in: .whitespacesAndNewlines) }

    private var matchedLetters: [StudyLetter] {
        guard !trimmedQuery.isEmpty, scope == .all || scope == .letters else { return [] }
        let q = trimmedQuery
        return content.letters.filter { l in
            [l.hebrew, l.sofit ?? "", l.nameEnglish, l.nameChinese, l.nameHebrew, l.modernSound, l.modernIpa, l.transliteration, l.meaning]
                .contains { $0.localizedStandardContains(q) }
        }
    }

    private var matchedWords: [StudyWord] {
        guard !trimmedQuery.isEmpty, scope == .all || scope == .words else { return [] }
        let q = trimmedQuery
        let unpointedQ = withoutHebrewMarks(q)
        let matches = content.words.filter { w in
            let fields = [w.hebrew, w.hebrewUnpointed, w.transliteration, w.meaningZh, w.root ?? "", w.ipa, w.note]
                + (w.alternateSpellings ?? [])
            return fields.contains { $0.localizedStandardContains(q) }
                || (!unpointedQ.isEmpty && w.hebrewUnpointed.localizedStandardContains(unpointedQ))
        }
        return Array(StudyContent.uniqueVocabulary(matches).prefix(40))
    }

    private var matchedPhrases: [StudyPhrase] {
        guard !trimmedQuery.isEmpty, scope == .all || scope == .phrases else { return [] }
        let q = trimmedQuery
        let unpointedQ = withoutHebrewMarks(q)
        return Array(content.phrases.filter { p in
            [p.hebrew, p.hebrewUnpointed, p.transliteration, p.meaningZh, p.scenario, p.note ?? ""]
                .contains { $0.localizedStandardContains(q) }
                || (!unpointedQ.isEmpty && p.hebrewUnpointed.localizedStandardContains(unpointedQ))
        }.prefix(20))
    }

    private var matchedReadings: [StudyReading] {
        guard !trimmedQuery.isEmpty, scope == .all || scope == .readings else { return [] }
        let q = trimmedQuery
        return Array(content.readings.filter { r in
            [r.title, r.category, r.source ?? ""].contains { $0.localizedStandardContains(q) }
                || r.sentences.contains { $0.chinese.localizedStandardContains(q) || $0.unpointed.localizedStandardContains(q) }
        }.prefix(12))
    }

    private var matchedRules: [RuleEntry] {
        guard !trimmedQuery.isEmpty, scope == .all || scope == .rules else { return [] }
        let q = trimmedQuery
        return Self.ruleEntries.filter { r in
            [r.title, r.subtitle, r.badge, r.keywords,
             studyL10n(r.title), studyL10n(r.subtitle), studyL10n(r.badge)]
                .contains { $0.localizedStandardContains(q) }
        }
    }

    var body: some View {
        let letters = matchedLetters
        let words = matchedWords
        let phrases = matchedPhrases
        let readings = matchedReadings
        let rules = matchedRules
        let total = letters.count + words.count + phrases.count + readings.count + rules.count
        let learnedCount = trimmedQuery.isEmpty
            ? content.uniqueWords.filter { progress.effectiveWordMastery($0.id) != .unlearned }.count
            : 0

        StudyPage(keyboardDismissMode: .immediately, showsScrollToTop: true) {
            HStack(alignment: .top, spacing: 12) {
                StudyHeading(title: "全局搜索", eyebrow: "全站内容检索")
                StudyProfileButton()
            }

            HStack(spacing: 9) {
                Image(systemName: "magnifyingglass")
                    .foregroundStyle(progress.theme.mutedInk)
                    .accessibilityHidden(true)
                TextField("搜字母、单词、短语、阅读、词根或规则…", text: $query)
                    .autocorrectionDisabled()
                    .textInputAutocapitalization(.never)
                    .focused($inputFocused)
                    .submitLabel(.search)
                    .onSubmit {
                        progress.recordGlobalSearch(trimmedQuery)
                        inputFocused = false
                    }
                if !query.isEmpty {
                    Button {
                        query = ""
                    } label: {
                        Image(systemName: "xmark.circle.fill")
                            .foregroundStyle(progress.theme.mutedInk)
                            .frame(width: 44, height: 44)
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("清除搜索词")
                }
            }
            .padding(.horizontal, 14)
            .frame(minHeight: 46)
            .background(progress.theme.cardSurface, in: Capsule())
            .overlay {
                Capsule()
                    .strokeBorder(progress.theme.outline.opacity(0.85), lineWidth: 1)
                    .allowsHitTesting(false)
            }

            ScrollView(.horizontal) {
                HStack(spacing: 6) {
                    ForEach(SearchScope.allCases) { item in
                        let active = scope == item
                        Button {
                            scope = item
                        } label: {
                            Text(LocalizedStringKey(item.title))
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(active ? Color.white : progress.theme.ink)
                                .padding(.horizontal, 12)
                                .frame(minHeight: 34)
                                .background(active ? progress.theme.primaryButton : progress.theme.insetSurface,
                                            in: Capsule())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            .scrollIndicators(.hidden)

            if trimmedQuery.isEmpty {
                emptyDiscoverySection(learnedCount: learnedCount)
            } else if total == 0 {
                ContentUnavailableView {
                    Label("未找到「\(trimmedQuery)」相关内容", systemImage: "magnifyingglass")
                } description: {
                    Text("试试输入希伯来语原词、音译、中文释义或词根（如 כ-ת-ב）。")
                } actions: {
                    Button("清除关键词") {
                        query = ""
                        scope = .all
                    }
                    .buttonStyle(StudyButtonStyle())
                }
            } else {
                Text("共找到 \(total) 条匹配结果")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)

                if !letters.isEmpty {
                    StudySectionTitle("字母 (\(letters.count))")
                    VStack(spacing: 8) {
                        ForEach(letters) { letter in
                            StudyCard(padding: 10) {
                                HStack(spacing: 12) {
                                    NavigationLink {
                                        LetterStudyView(letter: letter, content: content)
                                    } label: {
                                        HStack(spacing: 12) {
                                            Text(letter.hebrew)
                                                .font(.system(size: 28, weight: .bold, design: .serif))
                                                .frame(width: 44, height: 44)
                                                .background(progress.theme.insetSurface,
                                                            in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                                            VStack(alignment: .leading, spacing: 2) {
                                                Text("\(letter.nameEnglish) · \(letter.nameChinese)")
                                                    .font(.subheadline.weight(.bold))
                                                    .foregroundStyle(progress.theme.ink)
                                                Text("\(letter.modernIpa) · \(letter.meaning)")
                                                    .font(.caption)
                                                    .foregroundStyle(progress.theme.mutedInk)
                                                    .lineLimit(1)
                                            }
                                            Spacer(minLength: 4)
                                        }
                                        .contentShape(Rectangle())
                                    }
                                    .buttonStyle(.plain)
                                    .simultaneousGesture(TapGesture().onEnded { progress.recordGlobalSearch(trimmedQuery) })

                                    PronunciationButton(hebrew: letter.hebrew, iconOnly: true, title: "播放\(letter.nameChinese)发音")
                                }
                            }
                        }
                    }
                }

                if !words.isEmpty {
                    StudySectionTitle("单词 (\(words.count))")
                    LazyVStack(spacing: 8) {
                        ForEach(words) { word in
                            let mastery = progress.effectiveWordMastery(word.id)
                            StudyCard(padding: 10) {
                                HStack(spacing: 10) {
                                    NavigationLink {
                                        WordDetailView(word: word, content: content,
                                                       showNiqqud: progress.showNiqqud,
                                                       showCursive: progress.showCursive)
                                    } label: {
                                        HStack(spacing: 8) {
                                            VStack(alignment: .leading, spacing: 3) {
                                                HStack(spacing: 6) {
                                                    Text(word.transliteration)
                                                        .font(.subheadline.weight(.bold))
                                                        .foregroundStyle(progress.theme.ink)
                                                        .lineLimit(1)
                                                    if mastery != .unlearned {
                                                        Text(LocalizedStringKey(mastery.title))
                                                            .font(.caption2.weight(.semibold))
                                                            .foregroundStyle(progress.theme.accent)
                                                            .padding(.horizontal, 6)
                                                            .padding(.vertical, 2)
                                                            .background(progress.theme.highlightedSurface, in: Capsule())
                                                    }
                                                }
                                                Text(word.root.map { studyL10n("%@ · 词根 %@", word.meaningZh, $0) } ?? word.meaningZh)
                                                    .font(.caption)
                                                    .foregroundStyle(progress.theme.mutedInk)
                                                    .lineLimit(1)
                                            }
                                            Spacer(minLength: 4)
                                            HebrewText(text: progress.showNiqqud ? word.hebrew : word.hebrewUnpointed,
                                                       cursive: progress.showCursive, size: 26)
                                                .lineLimit(1)
                                                .minimumScaleFactor(0.75)
                                        }
                                        .contentShape(Rectangle())
                                    }
                                    .buttonStyle(.plain)
                                    .simultaneousGesture(TapGesture().onEnded { progress.recordGlobalSearch(trimmedQuery) })
                                    .studyCopyMenu(progress.showNiqqud ? word.hebrew : word.hebrewUnpointed)

                                    PronunciationButton(hebrew: word.hebrew, iconOnly: true, title: "播放\(word.meaningZh)发音")
                                }
                            }
                        }
                    }
                }

                if !phrases.isEmpty {
                    StudySectionTitle("情景短语 (\(phrases.count))")
                    VStack(spacing: 8) {
                        ForEach(phrases) { phrase in
                            let displayedPhrase = progress.showNiqqud ? phrase.hebrew : phrase.hebrewUnpointed
                            StudyCard(padding: 12, spacing: 6) {
                                HStack {
                                    Text(phrase.scenario)
                                        .font(.caption2.weight(.bold))
                                        .foregroundStyle(progress.theme.accent)
                                        .padding(.horizontal, 8)
                                        .padding(.vertical, 3)
                                        .background(progress.theme.highlightedSurface, in: Capsule())
                                    Spacer()
                                    PronunciationButton(hebrew: phrase.hebrew, iconOnly: true, title: "播放\(phrase.meaningZh)")
                                    StudyCopyButton(text: displayedPhrase, iconOnly: true)
                                }
                                HebrewText(text: displayedPhrase,
                                           cursive: progress.showCursive, size: 24)
                                    .frame(maxWidth: .infinity, alignment: .trailing)
                                Text(phrase.meaningZh)
                                    .font(.subheadline.weight(.semibold))
                                    .foregroundStyle(progress.theme.ink)
                                Text(phrase.transliteration)
                                    .font(.caption)
                                    .foregroundStyle(progress.theme.mutedInk)
                            }
                        }
                    }
                }

                if !readings.isEmpty {
                    StudySectionTitle("分级阅读 (\(readings.count))")
                    VStack(spacing: 8) {
                        ForEach(readings) { reading in
                            NavigationLink {
                                StudyReadingView(reading: reading, isFree: content.isFreeReading(reading.id))
                            } label: {
                                StudyCard(padding: 12) {
                                    HStack {
                                        VStack(alignment: .leading, spacing: 3) {
                                            Text(reading.category)
                                                .font(.caption2.weight(.bold))
                                                .foregroundStyle(progress.theme.success)
                                                .padding(.horizontal, 7)
                                                .padding(.vertical, 2)
                                                .background(progress.theme.successSurface, in: Capsule())
                                            Text(reading.title)
                                                .font(.subheadline.weight(.bold))
                                                .foregroundStyle(progress.theme.ink)
                                        }
                                        Spacer()
                                        Image(systemName: "chevron.right")
                                            .font(.caption.weight(.bold))
                                            .foregroundStyle(progress.theme.mutedInk)
                                    }
                                }
                            }
                            .buttonStyle(.plain)
                            .simultaneousGesture(TapGesture().onEnded { progress.recordGlobalSearch(trimmedQuery) })
                        }
                    }
                }

                if !rules.isEmpty {
                    StudySectionTitle("规则与语法 (\(rules.count))")
                    VStack(spacing: 8) {
                        ForEach(rules) { rule in
                            NavigationLink {
                                StudyRulesView(content: content, topic: rule.id)
                            } label: {
                                StudyCard(padding: 12) {
                                    HStack {
                                        VStack(alignment: .leading, spacing: 3) {
                                            HStack(spacing: 6) {
                                                Text(LocalizedStringKey(rule.badge))
                                                    .font(.caption2.weight(.bold))
                                                    .foregroundStyle(progress.theme.accent)
                                                    .padding(.horizontal, 6)
                                                    .padding(.vertical, 2)
                                                    .background(progress.theme.highlightedSurface, in: Capsule())
                                                Text(LocalizedStringKey(rule.title))
                                                    .font(.subheadline.weight(.bold))
                                                    .foregroundStyle(progress.theme.ink)
                                            }
                                            Text(LocalizedStringKey(rule.subtitle))
                                                .font(.caption)
                                                .foregroundStyle(progress.theme.mutedInk)
                                        }
                                        Spacer()
                                        Image(systemName: "chevron.right")
                                            .font(.caption.weight(.bold))
                                            .foregroundStyle(progress.theme.mutedInk)
                                    }
                                }
                            }
                            .buttonStyle(.plain)
                            .simultaneousGesture(TapGesture().onEnded { progress.recordGlobalSearch(trimmedQuery) })
                        }
                    }
                }
            }
        }
        .studyHome()
    }

    @ViewBuilder
    private func emptyDiscoverySection(learnedCount: Int) -> some View {
        let recent = progress.recentGlobalSearches
        if !recent.isEmpty {
            StudyCard(padding: 13, spacing: 10) {
                HStack {
                    Text("最近搜索")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer()
                    Button("清空") {
                        progress.clearGlobalSearches()
                    }
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)
                }
                ScrollView(.horizontal) {
                    HStack(spacing: 6) {
                        ForEach(recent, id: \.self) { term in
                            Button {
                                query = term
                                progress.recordGlobalSearch(term)
                            } label: {
                                Label(term, systemImage: "clock")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(progress.theme.ink)
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 6)
                                    .background(progress.theme.insetSurface, in: Capsule())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
                .scrollIndicators(.hidden)
            }
        }

        StudyCard(padding: 13, spacing: 10) {
            Text("热门检索推荐")
                .font(.caption.weight(.bold))
                .foregroundStyle(progress.theme.ink)
            ScrollView(.horizontal) {
                HStack(spacing: 6) {
                    ForEach(Self.hotTags, id: \.self) { tag in
                        let displayTag = studyL10n(tag)
                        Button {
                            query = displayTag
                            progress.recordGlobalSearch(displayTag)
                        } label: {
                            Text("# \(displayTag)")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(progress.theme.accent)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(progress.theme.highlightedSurface, in: Capsule())
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
            .scrollIndicators(.hidden)
        }

        LazyVGrid(columns: [GridItem(.flexible(), spacing: 10), GridItem(.flexible(), spacing: 10)], spacing: 10) {
            NavigationLink {
                LearnedWordsView(content: content)
            } label: {
                StudyCard(padding: 13, spacing: 6) {
                    StudyIconBadge(symbol: "checkmark.seal.fill", colors: progress.theme.heroGradient)
                    Text("已学习单词 (\(learnedCount))")
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Text("回顾已掌握与学习中词条")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            .buttonStyle(.plain)

            NavigationLink {
                StudyRulesView(content: content, topic: "roots")
            } label: {
                StudyCard(padding: 13, spacing: 6) {
                    StudyIconBadge(symbol: "point.3.connected.trianglepath.dotted", colors: progress.theme.indigoGradient)
                    Text("词根家族速查")
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Text("按三辅音词根串联记忆")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            .buttonStyle(.plain)
        }
    }
}
