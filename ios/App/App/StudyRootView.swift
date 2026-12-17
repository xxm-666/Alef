import Charts
import SwiftUI
import UIKit
import WidgetKit

struct StudyRootView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyFolderSyncManager.self) private var folderSync
    @Environment(StudyAudio.self) private var audio
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    @Environment(\.scenePhase) private var scenePhase
    let content: StudyContent
    @State private var letterPath = NavigationPath()
    @State private var wordPath = NavigationPath()
    @State private var practicePath: [StudyPracticeRoute] = []
    @State private var widgetTabIDs: [StudyWidgetRoute.Tab: UUID] = [:]
    @State private var tabBarRequests: [String: StudyTabBarRequest] = [:]
    @State private var purchases = StudyPurchases()
    @State private var showsProfileSheet = false
    @State private var showsLaunchSplash = true
    @State private var localizedContent: StudyContent?

    private var activeContent: StudyContent {
        let desired = progress.appLanguage.resolvedCode
        if let localizedContent, localizedContent.localeCode == desired {
            return localizedContent
        }
        return content
    }

    private var studyContent: StudyContent { activeContent.edition(hasFullAccess: purchases.hasFullAccess) }

    var body: some View {
        let content = studyContent
        let playbackError = audio.playbackError
        rootTabView(content: content)
        .id("root-tabs-\(progress.appLanguage.resolvedCode)")
        .modifier(StudyTabBarMinimization(isHidden: tabBarRequests[selectedTab]?.showsTabBar == false))
        .background(progress.theme.canvas)
        .tint(progress.theme.accent)
        .preferredColorScheme(progress.theme.preferredScheme)
        .environment(\.locale, progress.appLanguage.locale)
        .environment(\.openStudyProfile) { showsProfileSheet = true }
        .onChange(of: progress.appLanguage, initial: true) { _, language in
            let code = language.resolvedCode
            if activeContent.localeCode != code, let reloaded = try? StudyContent.load(localeCode: code) {
                localizedContent = reloaded
            }
        }
        .overlay {
            if showsLaunchSplash {
                StudyLaunchOverlay {
                    showsLaunchSplash = false
                }
                .transition(.opacity)
                .zIndex(100)
            }
        }
        .onAppear {
            if progress.widgetRequest != nil {
                showsLaunchSplash = false
            }
        }
        .sheet(isPresented: $showsProfileSheet) {
            NavigationStack {
                StudySettingsView(content: content, onDismiss: { showsProfileSheet = false })
            }
            .tint(progress.theme.accent)
            .preferredColorScheme(progress.theme.preferredScheme)
            .environment(\.locale, progress.appLanguage.locale)
            .environment(purchases)
            .presentationDragIndicator(.visible)
        }
        .onChange(of: progress.feedbackEnabled, initial: true) { _, enabled in audio.feedbackEnabled = enabled }
        .onChange(of: progress.prefersRecordings, initial: true) { _, enabled in audio.prefersRecordings = enabled }
        .onChange(of: progress.hapticsEnabled, initial: true) { _, enabled in audio.hapticsEnabled = enabled }
        .onChange(of: selectedTab) { _, _ in audio.stop() }
        .onChange(of: progress.widgetRequest, initial: true) { _, _ in handlePendingWidget() }
        .onChange(of: purchases.isReady) { _, isReady in
            guard isReady else { return }
            handlePendingWidget()
            handlePendingReminder()
        }
        .task { await purchases.listenForUpdates() }
        .task(id: scenePhase) {
            guard scenePhase == .active else { return }
            await purchases.refreshEntitlements()
            guard !Task.isCancelled else { return }
            handlePendingReminder()
            await courseAudio.retryQueuedDownloads()
        }
        .onChange(of: purchases.hasFullAccess) { _, hasAccess in
            if !hasAccess {
                audio.stop()
                letterPath = NavigationPath()
                wordPath = NavigationPath()
                practicePath = []
                widgetTabIDs = Dictionary(uniqueKeysWithValues:
                    [StudyWidgetRoute.Tab.alphabet, .words, .practice, .rules].map { ($0, UUID()) })
            }
        }
        .onReceive(NotificationCenter.default.publisher(for: StudyReminderManager.openReminderNotification)) { _ in
            handlePendingReminder()
        }
        .background {
            if purchases.isReady {
                StudyReminderSyncBridge(content: content)
                StudyWidgetWordsSyncBridge(content: content)
            }
        }
        .onChange(of: scenePhase, initial: true) { _, phase in
            guard (phase == .active || phase == .background) && folderSync.isConfigured else { return }
            Task { await folderSync.sync(progress: progress) }
        }
        .task(id: progress.syncRevision) {
            guard progress.syncRevision > 0 && folderSync.isConfigured else { return }
            do {
                try await Task.sleep(for: .seconds(2))
            } catch {
                return
            }
            await folderSync.sync(progress: progress)
        }
        .alert("发音", isPresented: Binding(get: { audio.playbackError != nil }, set: { visible in
            if !visible { audio.dismissError() }
        })) {
            Button("好", role: .cancel) {}
        } message: {
            Text(playbackError ?? "")
        }
        .environment(purchases)
    }

    @ViewBuilder
    private func rootTabView(content: StudyContent) -> some View {
        let selection = Binding(get: { selectedTab }, set: { progress.write($0, for: "alef.activeView.v1") })
        if #available(iOS 18, *) {
            TabView(selection: selection) {
                Tab("字母", systemImage: "book", value: "grid") {
                    alphabetTab(content: content)
                }
                Tab("内容", systemImage: "square.stack.3d.up", value: "words") {
                    wordsTab(content: content)
                }
                Tab("练习", systemImage: "pencil", value: "flashcards") {
                    practiceTab(content: content)
                }
                Tab("规则", systemImage: "list.bullet.rectangle", value: "rules") {
                    rulesTab(content: content)
                }
                Tab(value: "search", role: .search) {
                    searchTab(content: content)
                }
            }
        } else {
            TabView(selection: selection) {
                alphabetTab(content: content)
                    .tabItem { Label("字母", systemImage: "book") }
                    .tag("grid")
                wordsTab(content: content)
                    .tabItem { Label("内容", systemImage: "square.stack.3d.up") }
                    .tag("words")
                practiceTab(content: content)
                    .tabItem { Label("练习", systemImage: "pencil") }
                    .tag("flashcards")
                rulesTab(content: content)
                    .tabItem { Label("规则", systemImage: "list.bullet.rectangle") }
                    .tag("rules")
                searchTab(content: content)
                    .tabItem { Label("搜索", systemImage: "magnifyingglass") }
                    .tag("search")
            }
        }
    }

    private func alphabetTab(content: StudyContent) -> some View {
        NavigationStack(path: $letterPath) {
            AlphabetView(content: content)
                .navigationDestination(for: String.self) { id in
                    if let letter = content.letters.first(where: { $0.id == id }) {
                        LetterStudyView(letter: letter, content: content)
                    }
                }
        }
        .modifier(tabBarHost(for: "grid"))
        .id(widgetTabIDs[.alphabet]?.uuidString ?? "grid")
    }

    private func wordsTab(content: StudyContent) -> some View {
        NavigationStack(path: $wordPath) {
            WordsView(content: content)
                .navigationDestination(for: String.self) { id in
                    if let word = content.word(for: id) {
                        WordDetailView(word: word, content: content)
                    } else if content.isFreeEdition, activeContent.word(for: id) != nil {
                        // A previously rendered timeline may outlive an entitlement change.
                        StudyFullEditionView()
                    }
                }
        }
        .modifier(tabBarHost(for: "words"))
        .id(widgetTabIDs[.words]?.uuidString ?? "words")
    }

    private func practiceTab(content: StudyContent) -> some View {
        NavigationStack(path: $practicePath) {
            PracticeCenterView(content: content, startReview: startReview)
                .navigationDestination(for: StudyPracticeRoute.self) { route in
                    switch route {
                    case .reviewOverview:
                        StudyTodayReviewView(content: content, startReview: startReview)
                    case .reviewBatch(let batch):
                        StudyReviewBatchView(content: content, batch: batch)
                    }
                }
        }
        .modifier(tabBarHost(for: "flashcards"))
        .id(widgetTabIDs[.practice]?.uuidString ?? "flashcards")
    }

    private func rulesTab(content: StudyContent) -> some View {
        NavigationStack { StudyRulesView(content: content) }
            .modifier(tabBarHost(for: "rules"))
            .id(widgetTabIDs[.rules]?.uuidString ?? "rules")
    }

    private func searchTab(content: StudyContent) -> some View {
        NavigationStack { StudyGlobalSearchView(content: content) }
            .modifier(tabBarHost(for: "search"))
    }

    private func tabBarHost(for tab: String) -> StudyTabBarHost {
        StudyTabBarHost(showsTabBar: tabBarRequests[tab]?.showsTabBar) { id, showsTabBar in
            if let showsTabBar {
                let request = StudyTabBarRequest(id: id, showsTabBar: showsTabBar)
                if tabBarRequests[tab] != request { tabBarRequests[tab] = request }
            } else if tabBarRequests[tab]?.id == id {
                tabBarRequests[tab] = nil
            }
        }
    }

    private func handlePendingWidget() {
        guard purchases.isReady, let route = progress.widgetRequest else { return }
        progress.widgetRequest = nil
        openWidgetRoute(route)
    }

    private func openWidgetRoute(_ route: StudyWidgetRoute) {
        switch route {
        case .letter(let id):
            guard content.letters.contains(where: { $0.id == id }) else { return }
            letterPath = NavigationPath([id])
            progress.write(StudyWidgetRoute.Tab.alphabet.rawValue, for: "alef.activeView.v1")
        case .word(let id):
            guard let word = activeContent.word(for: id) else { return }
            wordPath = NavigationPath([word.id])
            progress.write(StudyWidgetRoute.Tab.words.rawValue, for: "alef.activeView.v1")
        case .tab(let tab):
            switch tab {
            case .alphabet: letterPath = NavigationPath()
            case .words: wordPath = NavigationPath()
            case .practice: practicePath = []
            case .rules: break
            }
            // Recreate the stack so a shortcut also dismisses view-based navigation destinations.
            widgetTabIDs[tab] = UUID()
            progress.write(tab.rawValue, for: "alef.activeView.v1")
        }
    }

    private func startReview() {
        if case .reviewBatch? = practicePath.last { return }
        if let batch = StudyReviewOverview.startBatch(content: studyContent, progress: progress) {
            practicePath.append(.reviewBatch(batch))
        } else if practicePath.isEmpty {
            practicePath.append(.reviewOverview)
        }
    }

    private func handlePendingReminder() {
        guard purchases.isReady, StudyReminderManager.takePendingOpen() else { return }
        progress.write(StudyWidgetRoute.Tab.practice.rawValue, for: "alef.activeView.v1")
        if case .reviewBatch? = practicePath.last { return }

        if let batch = StudyReviewOverview.startBatch(content: studyContent, progress: progress) {
            practicePath = [.reviewBatch(batch)]
        } else {
            openWidgetRoute(.tab(.practice))
        }
    }

    private var selectedTab: String {
        let saved = progress.read("alef.activeView.v1", default: "grid")
        return ["words", "flashcards", "rules", "search"].contains(saved) ? saved : "grid"
    }
}

private struct StudyOpenProfileKey: EnvironmentKey {
    static let defaultValue: @MainActor () -> Void = {}
}

extension EnvironmentValues {
    var openStudyProfile: @MainActor () -> Void {
        get { self[StudyOpenProfileKey.self] }
        set { self[StudyOpenProfileKey.self] = newValue }
    }
}

enum StudyAvatarPalette: String, CaseIterable, Identifiable {
    case ocean, emerald, amber, rose, violet, slate

    var id: String { rawValue }

    var label: String {
        switch self {
        case .ocean: studyL10n("海洋青蓝")
        case .emerald: studyL10n("翡翠森林")
        case .amber: studyL10n("耶路撒冷金")
        case .rose: studyL10n("玫瑰绯红")
        case .violet: studyL10n("紫罗兰夜")
        case .slate: studyL10n("极夜玄青")
        }
    }

    var colors: [Color] {
        switch self {
        case .ocean: [Color(red: 0.055, green: 0.455, blue: 0.565), Color(red: 0.145, green: 0.388, blue: 0.922)]
        case .emerald: [Color(red: 0.020, green: 0.588, blue: 0.412), Color(red: 0.051, green: 0.580, blue: 0.533)]
        case .amber: [Color(red: 0.851, green: 0.467, blue: 0.024), Color(red: 0.918, green: 0.345, blue: 0.047)]
        case .rose: [Color(red: 0.745, green: 0.071, blue: 0.235), Color(red: 0.925, green: 0.282, blue: 0.600)]
        case .violet: [Color(red: 0.427, green: 0.157, blue: 0.851), Color(red: 0.310, green: 0.275, blue: 0.898)]
        case .slate: [Color(red: 0.118, green: 0.161, blue: 0.231), Color(red: 0.059, green: 0.463, blue: 0.431)]
        }
    }

    static func gradient(for id: String) -> LinearGradient {
        let palette = Self(rawValue: id) ?? .ocean
        return LinearGradient(colors: palette.colors, startPoint: .topLeading, endPoint: .bottomTrailing)
    }
}

struct StudyAvatarView: View {
    let profile: StudyUserProfile
    var size: CGFloat = 38
    var showBorder = true

    private var customImage: UIImage? {
        guard profile.usesCustomPhoto else { return nil }
        return StudyUserAvatarStore.loadImage(revision: profile.photoRevision)
    }

    private var isHebrewIcon: Bool {
        profile.avatarIcon.unicodeScalars.contains { (0x0590...0x05FF).contains($0.value) }
    }

    var body: some View {
        Group {
            if let image = customImage {
                Image(uiImage: image)
                    .resizable()
                    .scaledToFill()
            } else {
                ZStack {
                    StudyAvatarPalette.gradient(for: profile.avatarGradientID)
                    Text(profile.avatarIcon.isEmpty ? "א" : profile.avatarIcon)
                        .font(.system(size: size * (isHebrewIcon ? 0.52 : 0.48),
                                      weight: .bold,
                                      design: isHebrewIcon ? .serif : .rounded))
                        .foregroundStyle(.white)
                }
            }
        }
        .frame(width: size, height: size)
        .clipShape(Circle())
        .overlay {
            if showBorder {
                Circle()
                    .strokeBorder(Color.white.opacity(0.65), lineWidth: 1.5)
            }
        }
        .shadow(color: Color.black.opacity(0.10), radius: 4, y: 2)
    }
}

struct StudyProfileButton: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.openStudyProfile) private var openProfile

    var body: some View {
        Button {
            openProfile()
        } label: {
            ZStack(alignment: .bottomTrailing) {
                StudyAvatarView(profile: progress.userProfile, size: 38, showBorder: false)
                    .padding(2)
                    .background(progress.theme.cardSurface, in: Circle())
                    .overlay {
                        Circle()
                            .strokeBorder(progress.theme.outline.opacity(0.85), lineWidth: 1)
                    }
                Image(systemName: "gearshape.fill")
                    .font(.system(size: 8.5, weight: .bold))
                    .foregroundStyle(.white)
                    .frame(width: 15, height: 15)
                    .background(progress.theme.accent, in: Circle())
                    .overlay {
                        Circle()
                            .strokeBorder(progress.theme.canvas, lineWidth: 1.5)
                    }
            }
            .frame(minWidth: 44, minHeight: 44)
            .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("我的与设置")
        .accessibilityHint("打开个人资料、头像自定义与学习配置")
    }
}

private struct StudyLaunchGreeting {
    let hebrew: String
    let transliteration: String
    let meaningZh: String
    let tag: String

    static func forCurrentSession() -> StudyLaunchGreeting {
        let hour = Calendar.current.component(.hour, from: .now)
        if (5..<11).contains(hour) {
            return StudyLaunchGreeting(hebrew: "בֹּקֶר טוֹב", transliteration: "Boker Tov", meaningZh: "早上好", tag: "晨间问候")
        }
        let all: [StudyLaunchGreeting] = [
            StudyLaunchGreeting(hebrew: "שָׁלוֹם", transliteration: "Shalom", meaningZh: "你好 · 和平", tag: "今日问候"),
            StudyLaunchGreeting(hebrew: "בְּרוּכִים הַבָּאִים", transliteration: "Bruchim HaBaim", meaningZh: "欢迎回来", tag: "欢迎词"),
            StudyLaunchGreeting(hebrew: "הַצְלָחָה", transliteration: "Hatzlacha", meaningZh: "祝你顺利", tag: "学习鼓励")
        ]
        return all.randomElement() ?? all[0]
    }
}

private struct AlefLaunchStroke: Shape {
    enum Segment { case spine, upperYod, lowerLeg }
    let segment: Segment

    func path(in rect: CGRect) -> Path {
        let sx = rect.width / 100
        let sy = rect.height / 100
        func pt(_ x: CGFloat, _ y: CGFloat) -> CGPoint {
            CGPoint(x: rect.minX + x * sx, y: rect.minY + y * sy)
        }
        var path = Path()
        switch segment {
        case .spine:
            path.move(to: pt(24, 22))
            path.addLine(to: pt(76, 78))
        case .upperYod:
            path.move(to: pt(73, 21))
            path.addCurve(to: pt(52, 47), control1: pt(72, 34), control2: pt(62, 43))
        case .lowerLeg:
            path.move(to: pt(46, 54))
            path.addCurve(to: pt(25, 79), control1: pt(35, 60), control2: pt(27, 68))
        }
        return path
    }
}

private struct StudyLaunchOverlay: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let onFinish: () -> Void

    @State private var greeting = StudyLaunchGreeting.forCurrentSession()
    @State private var plaqueAppeared = false
    @State private var stroke1: CGFloat = 0
    @State private var stroke2: CGFloat = 0
    @State private var stroke3: CGFloat = 0
    @State private var textAppeared = false
    @State private var greetingAppeared = false
    @State private var progressFraction: CGFloat = 0
    @State private var isExiting = false
    @State private var dismissed = false

    var body: some View {
        let heroColors = progress.theme.heroGradient
        let strokeGrad = LinearGradient(
            colors: [.white, Color(red: 0.94, green: 0.99, blue: 0.98), Color(red: 0.88, green: 0.95, blue: 1.0)],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
        ZStack {
            progress.theme.canvas.ignoresSafeArea()

            // Theme-adaptive ambient aurora orbs & subtle Hebrew watermarks
            GeometryReader { geo in
                ZStack {
                    Circle()
                        .fill(heroColors.first ?? progress.theme.accent)
                        .frame(width: 280, height: 280)
                        .blur(radius: 75)
                        .opacity(0.32)
                        .position(x: geo.size.width * 0.12, y: geo.size.height * 0.14)

                    Circle()
                        .fill(heroColors.last ?? progress.theme.accent)
                        .frame(width: 300, height: 300)
                        .blur(radius: 80)
                        .opacity(0.28)
                        .position(x: geo.size.width * 0.88, y: geo.size.height * 0.86)

                    watermark("ב", size: 52, angle: -12, x: geo.size.width * 0.12, y: geo.size.height * 0.20)
                    watermark("ש", size: 60, angle: 12, x: geo.size.width * 0.86, y: geo.size.height * 0.25)
                    watermark("ל", size: 50, angle: 8, x: geo.size.width * 0.14, y: geo.size.height * 0.72)
                    watermark("ת", size: 54, angle: -10, x: geo.size.width * 0.84, y: geo.size.height * 0.76)
                }
            }
            .ignoresSafeArea()
            .allowsHitTesting(false)

            VStack {
                HStack {
                    Text("ALEF")
                        .font(.caption2.weight(.bold))
                        .tracking(2.4)
                        .foregroundStyle(progress.theme.mutedInk.opacity(0.75))
                    Spacer()
                    Text("轻触跳过")
                        .font(.caption2.weight(.medium))
                        .foregroundStyle(progress.theme.mutedInk.opacity(0.65))
                }
                .padding(.horizontal, 26)
                .padding(.top, 14)

                Spacer()

                // Center Theme-Adaptive Liquid Glass Squircle + Animated 3-Stroke Alef
                VStack(spacing: 22) {
                    let outerShape = RoundedRectangle(cornerRadius: 32, style: .continuous)
                    let innerShape = RoundedRectangle(cornerRadius: 22, style: .continuous)
                    ZStack {
                        outerShape
                            .fill(LinearGradient(colors: heroColors, startPoint: .topLeading, endPoint: .bottomTrailing))
                            .overlay {
                                Circle()
                                    .fill(Color.white.opacity(0.32))
                                    .frame(width: 78, height: 78)
                                    .blur(radius: 20)
                                    .offset(x: -34, y: -34)
                            }
                            .overlay {
                                outerShape.strokeBorder(
                                    LinearGradient(
                                        colors: [Color.white.opacity(0.78), Color.white.opacity(0.20), Color.white.opacity(0.45)],
                                        startPoint: .topLeading,
                                        endPoint: .bottomTrailing
                                    ),
                                    lineWidth: 1.5
                                )
                            }
                            .clipShape(outerShape)

                        ZStack {
                            innerShape
                                .fill(LinearGradient(
                                    colors: [Color.white.opacity(0.24), Color.white.opacity(0.06)],
                                    startPoint: .topLeading,
                                    endPoint: .bottomTrailing
                                ))
                                .overlay {
                                    innerShape.strokeBorder(Color.white.opacity(0.30), lineWidth: 1)
                                }

                            ZStack {
                                AlefLaunchStroke(segment: .spine)
                                    .trim(from: 0, to: stroke1)
                                    .stroke(strokeGrad, style: StrokeStyle(lineWidth: 6.2, lineCap: .round))
                                AlefLaunchStroke(segment: .upperYod)
                                    .trim(from: 0, to: stroke2)
                                    .stroke(strokeGrad, style: StrokeStyle(lineWidth: 5.6, lineCap: .round))
                                AlefLaunchStroke(segment: .lowerLeg)
                                    .trim(from: 0, to: stroke3)
                                    .stroke(strokeGrad, style: StrokeStyle(lineWidth: 5.6, lineCap: .round))
                            }
                            .frame(width: 56, height: 56)
                        }
                        .frame(width: 86, height: 86)
                    }
                    .frame(width: 118, height: 118)
                    .shadow(color: (heroColors.first ?? progress.theme.accent).opacity(0.30), radius: 22, y: 12)
                    .scaleEffect(plaqueAppeared ? 1.0 : 0.86)
                    .opacity(plaqueAppeared ? 1.0 : 0.0)

                    VStack(spacing: 5) {
                        Text("Alef")
                            .font(.system(size: 34, weight: .heavy, design: .rounded))
                            .foregroundStyle(progress.theme.ink)
                        Text("从第一个字母开始 · 现代希伯来语")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    .opacity(textAppeared ? 1 : 0)
                    .offset(y: textAppeared ? 0 : 10)
                }

                Spacer()

                // Bottom Daily Hebrew Greeting Pill + Loading Bar
                VStack(spacing: 16) {
                    HStack(spacing: 12) {
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 6) {
                                Text(LocalizedStringKey(greeting.tag))
                                    .font(.caption2.weight(.bold))
                                    .foregroundStyle(progress.theme.accent)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 2)
                                    .background(progress.theme.insetSurface, in: Capsule())
                                Text(greeting.transliteration)
                                    .font(.caption.weight(.bold))
                                    .foregroundStyle(progress.theme.ink)
                            }
                            Text(LocalizedStringKey(greeting.meaningZh))
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        Spacer(minLength: 8)
                        Text(greeting.hebrew)
                            .font(.system(size: 24, weight: .bold, design: .serif))
                            .foregroundStyle(progress.theme.accent)
                            .environment(\.layoutDirection, .rightToLeft)
                    }
                    .padding(.horizontal, 16)
                    .padding(.vertical, 12)
                    .modifier(StudyGlassSurfaceModifier(cornerRadius: 22, interactive: false))
                    .opacity(greetingAppeared ? 1 : 0)
                    .offset(y: greetingAppeared ? 0 : 12)

                    ZStack(alignment: .leading) {
                        Capsule()
                            .fill(progress.theme.insetSurface)
                            .frame(width: 144, height: 4)
                        Capsule()
                            .fill(LinearGradient(colors: heroColors, startPoint: .leading, endPoint: .trailing))
                            .frame(width: 144 * progressFraction, height: 4)
                    }
                    .opacity(greetingAppeared ? 1 : 0)
                }
                .padding(.horizontal, 24)
                .padding(.bottom, 28)
            }
        }
        .scaleEffect(isExiting && !reduceMotion ? 1.035 : 1.0)
        .opacity(isExiting ? 0 : 1)
        .contentShape(Rectangle())
        .onTapGesture {
            finishSplash()
        }
        .task {
            if reduceMotion {
                plaqueAppeared = true
                stroke1 = 1
                stroke2 = 1
                stroke3 = 1
                textAppeared = true
                greetingAppeared = true
                progressFraction = 1
                try? await Task.sleep(for: .milliseconds(850))
                finishSplash()
                return
            }

            withAnimation(.spring(response: 0.52, dampingFraction: 0.82)) {
                plaqueAppeared = true
            }
            withAnimation(.easeOut(duration: 0.45).delay(0.10)) {
                stroke1 = 1
            }
            withAnimation(.easeOut(duration: 0.36).delay(0.36)) {
                stroke2 = 1
            }
            withAnimation(.easeOut(duration: 0.36).delay(0.54)) {
                stroke3 = 1
            }
            withAnimation(.easeOut(duration: 0.42).delay(0.28)) {
                textAppeared = true
            }
            withAnimation(.easeOut(duration: 0.42).delay(0.46)) {
                greetingAppeared = true
            }
            withAnimation(.easeInOut(duration: 1.25).delay(0.15)) {
                progressFraction = 1
            }
            try? await Task.sleep(for: .milliseconds(1550))
            finishSplash()
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(studyL10n("Alef 正在启动，%@，轻点跳过", studyL10n(greeting.meaningZh)))
    }

    private func watermark(_ letter: String, size: CGFloat, angle: Double, x: CGFloat, y: CGFloat) -> some View {
        Text(letter)
            .font(.system(size: size, weight: .bold, design: .serif))
            .foregroundStyle(progress.theme.ink.opacity(0.055))
            .rotationEffect(.degrees(angle))
            .position(x: x, y: y)
    }

    private func finishSplash() {
        guard !dismissed else { return }
        dismissed = true
        withAnimation(reduceMotion ? .easeOut(duration: 0.2) : .easeOut(duration: 0.36)) {
            isExiting = true
        }
        Task { @MainActor in
            try? await Task.sleep(for: .milliseconds(reduceMotion ? 210 : 370))
            onFinish()
        }
    }
}

private struct StudyWidgetWordsSyncBridge: View {
    private struct SyncKey: Equatable {
        let ids: Set<String>
        let localeCode: String
        let fullAccess: Bool
    }

    @Environment(StudyProgress.self) private var progress
    let content: StudyContent

    var body: some View {
        let key = SyncKey(
            ids: progress.learnedWidgetWordIDs.intersection(content.uniqueWords.map(\.studyID)),
            localeCode: progress.appLanguage.resolvedCode,
            fullAccess: !content.isFreeEdition
        )
        Color.clear
            .allowsHitTesting(false)
            .accessibilityHidden(true)
            .onChange(of: key, initial: true) { _, value in
                var changed = false
                if let langURL = StudyWidgetWords.languageURL,
                   (try? StudyWidgetWords.writeText(value.localeCode, to: langURL)) == true {
                    changed = true
                }
                if let url = StudyWidgetWords.accessURL,
                   (try? StudyWidgetWords.writeText(value.fullAccess ? "full" : "free", to: url)) == true {
                    changed = true
                }
                if changed {
                    WidgetCenter.shared.reloadTimelines(ofKind: StudyWidgetWords.dailyKind)
                }
                if let url = StudyWidgetWords.snapshotURL,
                   (try? StudyWidgetWords.writeIDs(value.ids, to: url)) == true {
                    changed = true
                }
                if changed {
                    WidgetCenter.shared.reloadTimelines(ofKind: StudyWidgetWords.kind)
                }
            }
    }
}

private struct StudyReminderSyncBridge: View {
    private struct ReminderSyncKey: Equatable {
        let active: Bool
        let language: String
        let preferences: ReminderPreferences
        let reviews: StudyReminderReviews
    }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyReminderManager.self) private var reminders
    @Environment(\.scenePhase) private var scenePhase
    let content: StudyContent

    var body: some View {
        let key = ReminderSyncKey(
            active: scenePhase == .active,
            language: progress.appLanguage.resolvedCode,
            preferences: progress.reminderPreferences,
            reviews: content.reminderReviews(in: progress)
        )
        Color.clear
            .frame(width: 0, height: 0)
            .allowsHitTesting(false)
            .accessibilityHidden(true)
            .task(id: key) {
                await reminders.sync(preferences: key.preferences, reviews: key.reviews)
            }
    }
}

extension StudyTheme {
    var preferredScheme: ColorScheme? {
        switch self {
        case .system: nil
        case .dark: .dark
        case .white, .parchment, .rose, .violet: .light
        }
    }

    var accent: Color { palette(light: dayAccent, dark: 0x5EC9C2) }
    var canvas: Color {
        let light: UInt32 = switch self {
        case .white: 0xF9FBF9
        case .parchment: 0xF7F0E3
        case .rose: 0xFBF1F3
        case .violet: 0xF5F1FA
        default: 0xF8F7F3
        }
        return palette(light: light, dark: 0x101214)
    }

    var ink: Color { palette(light: 0x142B34, dark: 0xF2F4F7) }
    var mutedInk: Color { palette(light: 0x4F656C, dark: 0x9BA4B0) }
    var cardSurface: Color {
        let light: UInt32 = switch self {
        case .parchment: 0xFFFBF3
        case .rose: 0xFFFAFB
        case .violet: 0xFDFAFF
        default: 0xFFFFFD
        }
        return palette(light: light, dark: 0x1A1D21)
    }
    var insetSurface: Color {
        let light: UInt32 = switch self {
        case .parchment: 0xF3EADC
        case .rose: 0xF7E8ED
        case .violet: 0xEEE8F7
        default: 0xEFF3F3
        }
        return palette(light: light, dark: 0x24282E)
    }
    var highlightedSurface: Color {
        let light: UInt32 = switch self {
        case .rose: 0xF7E3EA
        case .violet: 0xEEE5F8
        default: 0xDDEFF0
        }
        return palette(light: light, dark: 0x1E2C2E)
    }
    var outline: Color { palette(light: 0xDCE5E4, dark: 0x30363F) }
    var primaryButton: Color { palette(light: dayAccent, dark: 0x177274) }
    var learningAction: Color { palette(light: 0x2452A3, dark: 0x3B73CC) }
    var success: Color { palette(light: 0x246457, dark: 0x7CE0B8) }
    var successSurface: Color { palette(light: 0xE3F0E9, dark: 0x1B2E28) }
    var error: Color { palette(light: 0x993D45, dark: 0xFF9EA6) }
    var errorSurface: Color { palette(light: 0xF8E8EA, dark: 0x331E23) }
    var reminder: Color { palette(light: 0x88612A, dark: 0xF4C57A) }
    var reminderSurface: Color { palette(light: 0xFBF0DA, dark: 0x30271B) }

    func packStyle(for pack: StudyWordPack) -> (label: String, tint: Color) {
        switch pack.kind {
        case .phrases: return (studyL10n("短语"), palette(light: 0x136762, dark: 0x5EC9C2))
        case .readings: return (studyL10n("阅读"), palette(light: 0x57439A, dark: 0xBEA8FF))
        case .course: return (studyL10n("系统课程"), palette(light: 0x0E7490, dark: 0x5EEAD4))
        case .words:
            switch pack.group {
            case .frequency: return (studyL10n("分级词包"), palette(light: 0x24558C, dark: 0x8EC0FF))
            case .featured: return (studyL10n("进阶专题"), palette(light: 0x904821, dark: 0xFFB884))
            case .core: return (studyL10n("基础主题"), palette(light: 0x426238, dark: 0x9AD89B))
            case .content: return (studyL10n("词汇"), accent)
            case .courses: return (studyL10n("系统课程"), palette(light: 0x0E7490, dark: 0x5EEAD4))
            }
        }
    }

    private var dayAccent: UInt32 {
        switch self {
        case .rose: 0x893B58
        case .violet: 0x5D4685
        default: 0x17686D
        }
    }

    var heroGradient: [Color] {
        switch self {
        case .white:
            return [palette(light: 0x155E75, dark: 0x145B63), palette(light: 0x0D9488, dark: 0x1E3A5F)]
        case .parchment:
            return [palette(light: 0x0F766E, dark: 0x145B63), palette(light: 0xB45309, dark: 0x9A5B1A)]
        case .rose:
            return [palette(light: 0x9D174D, dark: 0x881337), palette(light: 0xE11D48, dark: 0x9F1239)]
        case .violet:
            return [palette(light: 0x5B21B6, dark: 0x4C1D95), palette(light: 0x4F46E5, dark: 0x3730A3)]
        case .dark:
            return [palette(light: 0x145B63, dark: 0x145B63), palette(light: 0x1E3A5F, dark: 0x1E3A5F)]
        case .system:
            return [palette(light: 0x0E7490, dark: 0x145B63), palette(light: 0x2563EB, dark: 0x1E3A5F)]
        }
    }

    var warmGradient: [Color] {
        [palette(light: 0xB45309, dark: 0x8C3D18), palette(light: 0xC2410C, dark: 0xA8521A)]
    }

    var indigoGradient: [Color] {
        [palette(light: 0x4F46E5, dark: 0x3D46A8), palette(light: 0x0E7490, dark: 0x185F6B)]
    }

    var ambientGlow: Color {
        switch self {
        case .parchment: palette(light: 0xD97706, dark: 0xF59E0B).opacity(0.14)
        case .rose: palette(light: 0xF43F5E, dark: 0xFB7185).opacity(0.14)
        case .violet: palette(light: 0x8B5CF6, dark: 0xA78BFA).opacity(0.16)
        default: palette(light: 0x0EA5E9, dark: 0x5EC9C2).opacity(0.12)
        }
    }

    var cardShadow: Color {
        palette(light: 0x0F172A, dark: 0x000000).opacity(0.08)
    }

    private func palette(light: UInt32, dark: UInt32) -> Color {
        Color(uiColor: UIColor { traits in
            let hex = traits.userInterfaceStyle == .dark ? dark : light
            return UIColor(red: CGFloat((hex >> 16) & 255) / 255,
                           green: CGFloat((hex >> 8) & 255) / 255,
                           blue: CGFloat(hex & 255) / 255, alpha: 1)
        })
    }
}

private struct StudyAudioScopeKey: EnvironmentKey {
    static let defaultValue: UUID? = nil
}

extension EnvironmentValues {
    var studyAudioScope: UUID? {
        get { self[StudyAudioScopeKey.self] }
        set { self[StudyAudioScopeKey.self] = newValue }
    }
}

struct StudyPage<Content: View>: View {
    private enum ScrollTarget: Hashable { case top }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var scrollSpace
    @State private var isAwayFromTop = false
    @State private var defaultAudioScope = UUID()
    var maxWidth: CGFloat = 620
    var keyboardDismissMode: ScrollDismissesKeyboardMode = .interactively
    var verticalBounce: ScrollBounceBehavior = .basedOnSize
    var showsScrollToTop = false
    var audioScope: UUID? = nil
    @ViewBuilder let content: () -> Content

    var body: some View {
        let scope = audioScope ?? defaultAudioScope
        page
            .environment(\.studyAudioScope, scope)
            .onDisappear { audio.stop(scope: scope) }
    }

    @ViewBuilder
    private var page: some View {
        if showsScrollToTop {
            if #available(iOS 18, *) {
                StudyScrollToTopPage(
                    keyboardDismissMode: keyboardDismissMode,
                    verticalBounce: verticalBounce
                ) {
                    pageContent
                }
            } else {
                ScrollViewReader { scroll in
                    scrollView
                        .overlay(alignment: .bottomTrailing) {
                            if isAwayFromTop {
                                StudyScrollToTopButton {
                                    withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.25)) {
                                        scroll.scrollTo(ScrollTarget.top, anchor: .top)
                                    }
                                }
                            }
                        }
                }
            }
        } else {
            scrollView
        }
    }

    private var scrollView: some View {
        let space = scrollSpace
        return ScrollView {
            if showsScrollToTop {
                VStack(spacing: 0) {
                    Color.clear
                        .frame(height: 1)
                        .accessibilityHidden(true)
                        .onGeometryChange(for: Bool.self) { geometry in
                            geometry.frame(in: .named(space)).minY < -220
                        } action: { isAwayFromTop = $0 }
                    pageContent
                }
                .id(ScrollTarget.top)
            } else {
                pageContent
            }
        }
        .coordinateSpace(name: space)
        .background(progress.theme.canvas.ignoresSafeArea())
        .scrollBounceBehavior(verticalBounce, axes: .vertical)
        .scrollDismissesKeyboard(keyboardDismissMode)
    }

    private var pageContent: some View {
        VStack(alignment: .leading, spacing: 16, content: content)
            .frame(maxWidth: maxWidth, alignment: .leading)
            .padding(.horizontal, 16)
            .padding(.top, 12)
            .padding(.bottom, 24)
            .frame(maxWidth: .infinity)
    }
}

private struct StudyScrollToTopButton: View {
    @Environment(StudyProgress.self) private var progress
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            Image(systemName: "arrow.up.to.line")
                .font(.headline)
                .foregroundStyle(.white)
                .frame(width: 48, height: 48)
                .background(progress.theme.primaryButton, in: Circle())
                .shadow(color: Color.black.opacity(0.18), radius: 8, y: 3)
                .contentShape(Circle())
        }
        .buttonStyle(.plain)
        .accessibilityLabel("回到顶部")
        .padding(16)
    }
}

@available(iOS 18, *)
private struct StudyScrollToTopPage<Content: View>: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var scrollPosition = ScrollPosition(edge: .top)
    @State private var isAwayFromTop = false
    let keyboardDismissMode: ScrollDismissesKeyboardMode
    let verticalBounce: ScrollBounceBehavior
    @ViewBuilder let content: () -> Content

    var body: some View {
        ScrollView {
            content()
        }
        .scrollPosition($scrollPosition)
        .onScrollGeometryChange(for: Bool.self) { geometry in
            geometry.contentOffset.y + geometry.contentInsets.top > 220
        } action: { _, away in
            isAwayFromTop = away
        }
        .background(progress.theme.canvas.ignoresSafeArea())
        .scrollBounceBehavior(verticalBounce, axes: .vertical)
        .scrollDismissesKeyboard(keyboardDismissMode)
        .overlay(alignment: .bottomTrailing) {
            if isAwayFromTop {
                StudyScrollToTopButton {
                    withAnimation(reduceMotion ? nil : .easeInOut(duration: 0.25)) {
                        scrollPosition.scrollTo(edge: .top)
                    }
                }
            }
        }
    }
}

struct StudyHeading: View {
    @Environment(StudyProgress.self) private var progress
    let title: String
    var eyebrow: String? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            if let eyebrow {
                Text(LocalizedStringKey(eyebrow))
                    .font(.caption2.weight(.bold))
                    .tracking(1.2)
                    .textCase(.uppercase)
                    .foregroundStyle(progress.theme.accent)
            }
            Text(LocalizedStringKey(title))
                .font(.largeTitle.weight(.bold))
                .foregroundStyle(progress.theme.ink)
                .accessibilityAddTraits(.isHeader)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct StudySectionTitle: View {
    @Environment(StudyProgress.self) private var progress
    private let content: Text

    init(_ title: LocalizedStringKey) {
        self.content = Text(title)
    }

    init<S: StringProtocol>(_ title: S) {
        self.content = Text(LocalizedStringKey(String(title)))
    }

    var body: some View {
        content
            .font(.headline)
            .foregroundStyle(progress.theme.ink)
            .accessibilityAddTraits(.isHeader)
    }
}

struct StudyCard<Content: View>: View {
    @Environment(StudyProgress.self) private var progress
    var highlighted = false
    var padding: CGFloat = 14
    var spacing: CGFloat = 10
    @ViewBuilder let content: () -> Content

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 20, style: .continuous)
        VStack(alignment: .leading, spacing: spacing, content: content)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(padding)
            .background(highlighted ? progress.theme.highlightedSurface : progress.theme.cardSurface, in: shape)
            .overlay {
                shape
                    .strokeBorder(progress.theme.outline.opacity(0.75), lineWidth: 1)
                    .allowsHitTesting(false)
            }
    }
}

struct StudyHeroCard<Content: View>: View {
    @Environment(StudyProgress.self) private var progress
    var colors: [Color]? = nil
    var padding: CGFloat = 16
    var spacing: CGFloat = 12
    @ViewBuilder let content: () -> Content

    var body: some View {
        let shape = RoundedRectangle(cornerRadius: 24, style: .continuous)
        let stops = colors ?? progress.theme.heroGradient
        VStack(alignment: .leading, spacing: spacing, content: content)
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(padding)
            .foregroundStyle(Color.white)
            .background {
                LinearGradient(colors: stops, startPoint: .topLeading, endPoint: .bottomTrailing)
                    .overlay(alignment: .topTrailing) {
                        Circle()
                            .fill(Color.white.opacity(0.14))
                            .frame(width: 140, height: 140)
                            .offset(x: 42, y: -48)
                            .allowsHitTesting(false)
                    }
                    .clipShape(shape)
            }
            .overlay {
                shape
                    .strokeBorder(Color.white.opacity(0.22), lineWidth: 1)
                    .allowsHitTesting(false)
            }
    }
}

struct StudyIconBadge: View {
    let symbol: String
    var colors: [Color]
    var size: CGFloat = 34

    var body: some View {
        Image(systemName: symbol)
            .font(.system(size: size * 0.46, weight: .semibold))
            .foregroundStyle(Color.white)
            .frame(width: size, height: size)
            .background(
                LinearGradient(colors: colors, startPoint: .topLeading, endPoint: .bottomTrailing),
                in: RoundedRectangle(cornerRadius: size * 0.30, style: .continuous)
            )
            .accessibilityHidden(true)
    }
}

struct StudyProgressRing: View {
    let value: Double
    let total: Double
    var lineWidth: CGFloat = 5
    var size: CGFloat = 52
    var tint: Color = .white

    private var fraction: Double {
        guard total > 0 else { return 0 }
        return min(1, max(0, value / total))
    }

    var body: some View {
        ZStack {
            Circle()
                .stroke(tint.opacity(0.24), lineWidth: lineWidth)
            Circle()
                .trim(from: 0, to: fraction)
                .stroke(tint, style: StrokeStyle(lineWidth: lineWidth, lineCap: .round))
                .rotationEffect(.degrees(-90))
            Text("\(Int((fraction * 100).rounded()))%")
                .font(.caption2.weight(.bold).monospacedDigit())
                .foregroundStyle(tint)
        }
        .frame(width: size, height: size)
        .accessibilityHidden(true)
    }
}

struct StudyRow: View {
    @Environment(StudyProgress.self) private var progress
    let title: LocalizedStringKey
    let symbol: String
    var subtitle: LocalizedStringKey? = nil
    var value: LocalizedStringKey? = nil
    var chevron = true
    var emphasized = false
    var badgeColors: [Color]? = nil

    init(title: String, symbol: String, subtitle: String? = nil, value: String? = nil,
         chevron: Bool = true, emphasized: Bool = false, badgeColors: [Color]? = nil) {
        self.title = LocalizedStringKey(title)
        self.symbol = symbol
        self.subtitle = subtitle.map { LocalizedStringKey($0) }
        self.value = value.map { LocalizedStringKey($0) }
        self.chevron = chevron
        self.emphasized = emphasized
        self.badgeColors = badgeColors
    }

    init(key title: LocalizedStringKey, symbol: String, subtitle: LocalizedStringKey? = nil,
         value: LocalizedStringKey? = nil, chevron: Bool = true, emphasized: Bool = false,
         badgeColors: [Color]? = nil) {
        self.title = title
        self.symbol = symbol
        self.subtitle = subtitle
        self.value = value
        self.chevron = chevron
        self.emphasized = emphasized
        self.badgeColors = badgeColors
    }

    var body: some View {
        HStack(spacing: 11) {
            if let badgeColors, !emphasized {
                StudyIconBadge(symbol: symbol, colors: badgeColors)
            } else {
                Image(systemName: symbol)
                    .font(.body.weight(.medium))
                    .foregroundStyle(emphasized ? Color.white : progress.theme.accent)
                    .frame(minWidth: 27)
                    .accessibilityHidden(true)
            }
            VStack(alignment: .leading, spacing: 3) {
                Text(title).font(.subheadline.weight(.semibold)).foregroundStyle(emphasized ? Color.white : progress.theme.ink)
                if let subtitle {
                    Text(subtitle).font(.caption).foregroundStyle(emphasized ? Color.white.opacity(0.9) : progress.theme.mutedInk)
                }
            }
            Spacer(minLength: 0)
            if let value {
                Text(value).font(.caption).foregroundStyle(emphasized ? Color.white : progress.theme.mutedInk)
            }
            if chevron {
                Image(systemName: "chevron.right")
                    .font(.caption2.weight(.semibold))
                    .foregroundStyle(emphasized ? Color.white : progress.theme.mutedInk)
                    .accessibilityHidden(true)
            }
        }
        .frame(minHeight: 44)
        .padding(emphasized ? 14 : 0)
        .background {
            if emphasized {
                RoundedRectangle(cornerRadius: 20, style: .continuous)
                    .fill(LinearGradient(colors: progress.theme.heroGradient, startPoint: .topLeading, endPoint: .bottomTrailing))
            }
        }
        .contentShape(Rectangle())
        .accessibilityElement(children: .combine)
    }
}

struct StudyNotice: View {
    @Environment(StudyProgress.self) private var progress
    let title: String
    let symbol: String
    var note: String? = nil
    var reminder = false

    var body: some View {
        StudyRow(title: title, symbol: symbol, subtitle: note, chevron: false)
            .padding(.horizontal, 9)
            .background(reminder ? progress.theme.reminderSurface : progress.theme.highlightedSurface,
                        in: RoundedRectangle(cornerRadius: 12))
    }
}

enum StudyProficiencyStyle {
    private static let stops: [(t: Double, r: Double, g: Double, b: Double)] = [
        (0.00, 0.58, 0.64, 0.72), // 柔和灰
        (0.18, 0.94, 0.27, 0.27), // 珊瑚红
        (0.38, 0.96, 0.62, 0.04), // 琥珀黄
        (0.58, 0.23, 0.51, 0.96), // 天青蓝
        (0.78, 0.55, 0.36, 0.96), // 优雅紫
        (0.90, 0.08, 0.72, 0.65), // 青碧过渡
        (1.00, 0.06, 0.73, 0.51)  // 翡翠绿
    ]

    static var spectrumGradient: LinearGradient {
        LinearGradient(
            stops: stops.map {
                Gradient.Stop(color: Color(red: $0.r, green: $0.g, blue: $0.b), location: $0.t)
            },
            startPoint: .leading,
            endPoint: .trailing
        )
    }

    static func color(for proficiency: Int) -> Color {
        let t = min(1.0, max(0.0, Double(proficiency) / 100.0))
        guard let upperIndex = stops.firstIndex(where: { $0.t >= t }) else {
            let last = stops[stops.count - 1]
            return Color(red: last.r, green: last.g, blue: last.b)
        }
        if upperIndex == 0 {
            let first = stops[0]
            return Color(red: first.r, green: first.g, blue: first.b)
        }
        let low = stops[upperIndex - 1]
        let high = stops[upperIndex]
        let span = max(0.0001, high.t - low.t)
        let ratio = (t - low.t) / span
        return Color(
            red: low.r + (high.r - low.r) * ratio,
            green: low.g + (high.g - low.g) * ratio,
            blue: low.b + (high.b - low.b) * ratio
        )
    }

    static func stageTitle(for proficiency: Int) -> String {
        switch min(100, max(0, proficiency)) {
        case 0: studyL10n("未开始")
        case 1..<25: studyL10n("初识")
        case 25..<45: studyL10n("初记")
        case 45..<65: studyL10n("巩固")
        case 65..<85: studyL10n("熟悉")
        case 85..<100: studyL10n("熟练")
        default: studyL10n("牢记")
        }
    }
}

struct StudyProficiencyMeter: View {
    @Environment(StudyProgress.self) private var progress
    let proficiency: Int
    var width: CGFloat? = nil
    var height: CGFloat = 7

    var body: some View {
        let clamped = min(100, max(0, proficiency))
        let fraction = Double(clamped) / 100.0
        Capsule()
            .fill(progress.theme.insetSurface)
            .frame(width: width, height: height)
            .frame(maxWidth: width == nil ? .infinity : nil)
            .overlay(alignment: .leading) {
                GeometryReader { proxy in
                    let filledWidth = clamped == 0 ? 0 : max(height, proxy.size.width * fraction)
                    StudyProficiencyStyle.spectrumGradient
                        .frame(width: proxy.size.width, height: height)
                        .mask(alignment: .leading) {
                            Capsule()
                                .frame(width: filledWidth, height: height)
                        }
                }
            }
            .clipShape(Capsule())
            .accessibilityElement(children: .ignore)
            .accessibilityLabel("记忆熟练度 \(StudyProficiencyStyle.stageTitle(for: clamped))")
            .accessibilityValue("\(clamped)%")
    }
}

struct StudyProficiencyCard: View {
    @Environment(StudyProgress.self) private var progress
    let proficiency: Int
    let schedule: ReviewSchedule?
    let mastery: Mastery
    var onToggleRemembered: (() -> Void)? = nil

    private var tint: Color {
        StudyProficiencyStyle.color(for: proficiency)
    }

    private var subtitle: String {
        if schedule?.isDecayed(mastery: mastery) == true {
            return studyL10n("久未复习记忆有所回落")
        }
        return proficiency == 0 ? studyL10n("正常拼读或复习会自动累积熟练度") : studyL10n("继续练习颜色会逐步过渡到绿色")
    }

    var body: some View {
        StudyCard(padding: 12, spacing: 8) {
            HStack(spacing: 8) {
                Label("记忆熟练度", systemImage: "brain.head.profile")
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(progress.theme.ink)
                Spacer(minLength: 4)
                HStack(spacing: 5) {
                    Circle()
                        .fill(tint)
                        .frame(width: 8, height: 8)
                    Text(StudyProficiencyStyle.stageTitle(for: proficiency))
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                }
                .padding(.horizontal, 9)
                .padding(.vertical, 3)
                .background(tint.opacity(0.16), in: Capsule())
            }
            StudyProficiencyMeter(proficiency: proficiency, height: 8)
            HStack(alignment: .center, spacing: 8) {
                Text(subtitle)
                    .font(.caption)
                    .foregroundStyle(schedule?.isDue == true ? progress.theme.reminder : progress.theme.mutedInk)
                if let onToggleRemembered {
                    Spacer(minLength: 4)
                    let remembered = mastery == .mastered
                    Button(action: onToggleRemembered) {
                        Label(LocalizedStringKey(remembered ? "已记住" : "标记已记住"),
                              systemImage: remembered ? "checkmark.seal.fill" : "checkmark.seal")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(remembered ? progress.theme.success : progress.theme.accent)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(
                                remembered ? progress.theme.successSurface : progress.theme.accent.opacity(0.12),
                                in: Capsule()
                            )
                            .contentShape(Capsule())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel(remembered ? "已记住，点按恢复常规练习" : "标记为已记住")
                }
            }
        }
    }
}

struct StudyMemoryCurveEntry: View {
    enum Item {
        case letter(String)
        case word(String)

        var reviewInstructions: String {
            switch self {
            case .letter: studyL10n("在「复习字母」提交答案，或翻开字母闪卡后选择自评。闪卡自评和到期题首次作答会更新排程。")
            case .word: studyL10n("在「复习单词」首次提交答案后，系统根据作答结果和以往记录安排下次复习。完成「今日记词」的单词拼写也会更新排程。")
            }
        }

        func resultLabel(for grade: ReviewGrade) -> String {
            switch self {
            case .letter: studyL10n(grade.title)
            case .word: grade == .again ? studyL10n("答错") : studyL10n("答对")
            }
        }
    }

    @State private var showsCurve = false
    let item: Item

    var body: some View {
        Button {
            showsCurve = true
        } label: {
            Label("记忆曲线", systemImage: "chart.line.downtrend.xyaxis")
                .labelStyle(.iconOnly)
        }
        .sheet(isPresented: $showsCurve) {
            NavigationStack {
                StudyMemoryCurveView(item: item)
                    .toolbar {
                        ToolbarItem(placement: .confirmationAction) {
                            Button("完成") { showsCurve = false }
                        }
                    }
            }
        }
    }
}

private struct StudyMemoryCurveView: View {
    @Environment(StudyProgress.self) private var progress
    let item: StudyMemoryCurveEntry.Item

    private var record: (schedule: ReviewSchedule?, mastery: Mastery) {
        switch item {
        case .letter(let id): (progress.letterSchedule[id], progress.letterMastery[id] ?? .unlearned)
        case .word(let id): (progress.schedule[progress.studyWordID(id)], progress.wordMastery[progress.studyWordID(id)] ?? .unlearned)
        }
    }

    var body: some View {
        TimelineView(.periodic(from: .now, by: 60)) { timeline in
            let (schedule, mastery) = record
            StudyPage {
                if let schedule {
                    let now = timeline.date
                    let start = schedule.proficiencyReferenceDate
                    StudyCard {
                        StudySectionTitle("当前熟练度")
                        Text("\(schedule.proficiency(at: now, mastery: mastery)) / 100")
                            .font(.title2.bold().monospacedDigit())
                        curve(schedule: schedule, mastery: mastery, now: now)
                        Text(schedule.reviewDate >= start
                             ? studyL10n("圆点是现在，虚线是复习日期。横轴从本轮起点算起，分数为模型估算。")
                             : studyL10n("圆点是现在。复习日期早于本轮起点，见下方排程。分数为模型估算。"))
                            .font(.footnote)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    StudyCard {
                        if schedule.lastReview?.date != start {
                            StudyRow(title: schedule.updatedAt == nil ? "本轮起点（推算）" : "本轮起点", symbol: "clock",
                                     subtitle: start.formatted(date: .abbreviated, time: .shortened), chevron: false)
                        }
                        if let lastReview = schedule.lastReview {
                            StudyRow(title: lastReview.date == start ? "最近正式复习（本轮起点）" : "最近正式复习",
                                     symbol: "clock.arrow.circlepath",
                                     subtitle: lastReview.date.formatted(date: .abbreviated, time: .shortened),
                                     value: item.resultLabel(for: lastReview.grade), chevron: false)
                        }
                        StudyRow(title: schedule.isDue(at: now) ? "下次复习 · 已到期" : "下次复习", symbol: "calendar",
                                 subtitle: schedule.reviewDate.formatted(date: .abbreviated, time: .shortened), chevron: false)
                        StudyRow(title: "当前间隔", symbol: "arrow.left.and.right",
                                 value: schedule.intervalLabel, chevron: false)
                    }
                } else {
                    ContentUnavailableView("暂无记忆曲线", systemImage: "chart.line.downtrend.xyaxis",
                                           description: Text("完成一次练习或复习后，就能查看熟练度的变化。"))
                }
                StudyCard {
                    StudySectionTitle("怎样算一次复习")
                    Text(item.reviewInstructions)
                    Text("普通练习会更新熟练度。同轮补练计入练习次数，沿用首次作答的排程。")
                        .foregroundStyle(progress.theme.mutedInk)
                }
                .font(.subheadline)
            }
        }
        .navigationTitle("记忆曲线")
        .navigationBarTitleDisplayMode(.inline)
    }

    private func curve(schedule: ReviewSchedule, mastery: Mastery, now: Date) -> some View {
        let start = schedule.proficiencyReferenceDate
        let secondsPerDay = 86_400.0
        let today = max(0, now.timeIntervalSince(start) / secondsPerDay)
        let reviewDay = schedule.reviewDate.timeIntervalSince(start) / secondsPerDay
        let neededDays = max(today, reviewDay) + 1
        let endDay = [14.0, 30, 60, 90, 180, 365].first { $0 >= neededDays } ?? ceil(neededDays / 90) * 90
        let tickDays = [0.0, floor(endDay / 2), endDay]
        let graceDay = Double(max(1, schedule.intervalDays)) / 2
        var sampleDays = Set((0...80).map { Double($0) * endDay / 80 })
        sampleDays.insert(today)
        if graceDay <= endDay { sampleDays.insert(graceDay) }

        return Chart {
            if reviewDay >= 0 {
                RuleMark(x: .value("下次复习", reviewDay))
                    .foregroundStyle(progress.theme.mutedInk)
                    .lineStyle(StrokeStyle(lineWidth: 1, dash: [4, 4]))
            }
            ForEach(sampleDays.sorted(), id: \.self) { day in
                let date = start.addingTimeInterval(day * secondsPerDay)
                LineMark(x: .value("经过天数", day),
                         y: .value("熟练度", schedule.proficiency(at: date, mastery: mastery)))
                    .foregroundStyle(progress.theme.learningAction)
            }
            PointMark(x: .value("现在", today),
                      y: .value("熟练度", schedule.proficiency(at: now, mastery: mastery)))
                .foregroundStyle(progress.theme.accent)
                .symbolSize(80)
        }
        .chartXScale(domain: 0...endDay)
        .chartXAxis {
            AxisMarks(values: tickDays) { value in
                AxisTick()
                AxisValueLabel {
                    if let day = value.as(Double.self) {
                        Text("第 \(day.formatted(.number.precision(.fractionLength(0)))) 天")
                    }
                }
            }
        }
        .chartYScale(domain: 0...100)
        .chartYAxis {
            AxisMarks(values: [0, 50, 100]) { value in
                AxisGridLine()
                AxisValueLabel {
                    if let score = value.as(Int.self) { Text(score, format: .number) }
                }
            }
        }
        .frame(height: 180)
        .accessibilityHidden(true)
    }
}

struct StudyButtonStyle: ButtonStyle {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.isEnabled) private var enabled
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    var prominent = false
    var selected = false
    var learningAction = false

    func makeBody(configuration: Configuration) -> some View {
        let filled = prominent || selected || (learningAction && enabled)
        let fill = learningAction && enabled ? progress.theme.learningAction : progress.theme.primaryButton
        configuration.label
            .font(.subheadline.weight(.semibold))
            .foregroundStyle(filled ? Color.white : progress.theme.accent)
            .padding(.horizontal, 12)
            .padding(.vertical, 4)
            .frame(minHeight: 44)
            .background(filled ? fill : progress.theme.insetSurface, in: Capsule())
            .opacity(enabled ? (configuration.isPressed ? 0.84 : 1) : 0.58)
            .scaleEffect(reduceMotion || !enabled ? 1 : (configuration.isPressed ? 0.96 : 1))
            .animation(reduceMotion ? nil : .spring(response: 0.25, dampingFraction: 0.72), value: configuration.isPressed)
            .contentShape(Capsule())
    }
}

struct StudySegments<Value: Hashable>: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var segmentNamespace
    let title: String
    let options: [(value: Value, title: String)]
    @Binding var selection: Value
    var compact = false

    var body: some View {
        let outerRadius: CGFloat = compact ? 10 : 12
        let innerRadius: CGFloat = compact ? 7.5 : 9.5
        let itemHeight: CGFloat = compact ? 32 : 36
        let outerShape = RoundedRectangle(cornerRadius: outerRadius, style: .continuous)
        let innerShape = RoundedRectangle(cornerRadius: innerRadius, style: .continuous)

        if typeSize.isAccessibilitySize {
            Picker(title, selection: $selection) {
                ForEach(options, id: \.value) { option in Text(LocalizedStringKey(option.title)).tag(option.value) }
            }
            .pickerStyle(.menu)
            .frame(maxWidth: .infinity, minHeight: 44)
            .background(progress.theme.insetSurface, in: outerShape)
            .overlay {
                outerShape
                    .strokeBorder(progress.theme.outline.opacity(0.65), lineWidth: 1)
                    .allowsHitTesting(false)
            }
        } else {
            HStack(spacing: 3) {
                ForEach(options, id: \.value) { option in
                    let isSelected = selection == option.value
                    Button {
                        guard !isSelected else { return }
                        if progress.hapticsEnabled {
                            UISelectionFeedbackGenerator().selectionChanged()
                        }
                        if reduceMotion {
                            selection = option.value
                        } else {
                            withAnimation(.spring(response: 0.28, dampingFraction: 0.8)) {
                                selection = option.value
                            }
                        }
                    } label: {
                        Text(LocalizedStringKey(option.title))
                            .font((compact ? Font.footnote : Font.subheadline).weight(isSelected ? .semibold : .medium))
                            .multilineTextAlignment(.center)
                            .fixedSize(horizontal: false, vertical: true)
                            .foregroundStyle(isSelected ? Color.white : progress.theme.mutedInk)
                            .frame(maxWidth: .infinity, minHeight: itemHeight)
                            .padding(.horizontal, 6)
                            .background {
                                if isSelected {
                                    innerShape
                                        .fill(progress.theme.primaryButton)
                                        .shadow(color: Color.black.opacity(0.14), radius: 2, y: 1)
                                        .matchedGeometryEffect(id: "activeSegment", in: segmentNamespace)
                                }
                            }
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(isSelected ? .isSelected : [])
                }
            }
            .padding(3)
            .background(progress.theme.insetSurface, in: outerShape)
            .overlay {
                outerShape
                    .strokeBorder(progress.theme.outline.opacity(0.65), lineWidth: 1)
                    .allowsHitTesting(false)
            }
            .accessibilityElement(children: .contain)
            .accessibilityLabel(title)
        }
    }
}

extension View {
    func studyHome() -> some View {
        modifier(StudyHomeBars())
    }

    func studyDetail(_ title: String, showsTabBar: Bool? = nil) -> some View {
        navigationTitle(LocalizedStringKey(title))
            .navigationBarTitleDisplayMode(.inline)
            .toolbar(.visible, for: .navigationBar)
            .modifier(StudyDetailTabBar(showsTabBar: showsTabBar))
    }

    func studyGlassSurface(cornerRadius: CGFloat = 22, interactive: Bool = false) -> some View {
        modifier(StudyGlassSurfaceModifier(cornerRadius: cornerRadius, interactive: interactive))
    }
}

private struct StudyTabBarRequest: Equatable {
    let id: UUID
    let showsTabBar: Bool
}

private struct StudyTabBarUpdateKey: EnvironmentKey {
    static let defaultValue: (@MainActor (UUID, Bool?) -> Void)? = nil
}

private extension EnvironmentValues {
    var studyTabBarUpdate: (@MainActor (UUID, Bool?) -> Void)? {
        get { self[StudyTabBarUpdateKey.self] }
        set { self[StudyTabBarUpdateKey.self] = newValue }
    }
}

private struct StudyTabBarHost: ViewModifier {
    let showsTabBar: Bool?
    let update: @MainActor (UUID, Bool?) -> Void

    func body(content: Content) -> some View {
        content
            .environment(\.studyTabBarUpdate, update)
            .toolbar(showsTabBar.map { $0 ? .visible : .hidden } ?? .automatic, for: .tabBar)
    }
}

private struct StudyDetailTabBar: ViewModifier {
    @Environment(\.studyTabBarUpdate) private var update
    @State private var id = UUID()
    @State private var isOnScreen = false
    let showsTabBar: Bool?

    func body(content: Content) -> some View {
        if let update, let showsTabBar {
            content
                .onAppear {
                    isOnScreen = true
                    update(id, showsTabBar)
                }
                .onChange(of: showsTabBar) { _, visible in
                    if isOnScreen { update(id, visible) }
                }
                .onDisappear {
                    isOnScreen = false
                    update(id, nil)
                }
        } else {
            content.toolbar(showsTabBar == true ? .visible : .hidden, for: .tabBar)
        }
    }
}

private struct StudyTabBarMinimization: ViewModifier {
    let isHidden: Bool

    func body(content: Content) -> some View {
        if #available(iOS 26, *) {
            content.tabBarMinimizeBehavior(isHidden ? .never : .onScrollDown)
        } else {
            content
        }
    }
}

private struct StudyGlassSurfaceModifier: ViewModifier {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency
    let cornerRadius: CGFloat
    let interactive: Bool

    func body(content: Content) -> some View {
        let shape = RoundedRectangle(cornerRadius: cornerRadius, style: .continuous)
        if reduceTransparency {
            content
                .background(progress.theme.cardSurface, in: shape)
                .overlay {
                    shape.strokeBorder(progress.theme.outline, lineWidth: 1)
                        .allowsHitTesting(false)
                }
        } else if #available(iOS 26, *) {
            if interactive {
                content.glassEffect(.regular.interactive(), in: shape)
            } else {
                content.glassEffect(.regular, in: shape)
            }
        } else {
            content
                .background(.regularMaterial, in: shape)
                .overlay {
                    shape.strokeBorder(progress.theme.outline.opacity(0.65), lineWidth: 1)
                        .allowsHitTesting(false)
                }
        }
    }
}

private struct StudyHomeBars: ViewModifier {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    func body(content: Content) -> some View {
        let page = content
            .toolbar(.hidden, for: .navigationBar)
        if reduceTransparency {
            page
                .toolbarBackground(progress.theme.cardSurface, for: .tabBar)
                .toolbarBackground(.visible, for: .tabBar)
        } else if #available(iOS 26, *) {
            page
        } else {
            page
                .toolbarBackground(.thinMaterial, for: .tabBar)
                .toolbarBackground(.visible, for: .tabBar)
        }
    }
}

struct PronunciationButton: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @Environment(\.studyAudioScope) private var audioScope
    @State private var fallbackAudioScope = UUID()
    @State private var playback = StudyAudio.PlaybackIndicator()
    let hebrew: String
    var iconOnly = false
    var rate: Double?
    var title = "播放发音"
    var minimumHitSize: CGFloat?
    var prominent = false
    var bundledOnly = false
    var allowDownloadedRecording = false
    var recordingKey: String? = nil

    private var effectiveAudioScope: UUID {
        audioScope ?? fallbackAudioScope
    }

    var body: some View {
        let isPlaying = playback.playingText == hebrew
        let localizedTitle = studyL10n(title)
        Group {
            if iconOnly {
                Button(action: play) {
                    Image(systemName: isPlaying ? "speaker.wave.2.fill" : "speaker.wave.2")
                        .font(.subheadline.weight(.medium))
                        .foregroundStyle(isPlaying ? Color.white : progress.theme.accent)
                        .frame(width: 34, height: 34)
                        .background(isPlaying ? progress.theme.accent : progress.theme.highlightedSurface, in: Circle())
                        .overlay {
                            if isPlaying {
                                Circle()
                                    .strokeBorder(progress.theme.accent.opacity(0.45), lineWidth: 2)
                                    .scaleEffect(1.18)
                            }
                        }
                        .frame(minWidth: minimumHitSize ?? 44, minHeight: minimumHitSize ?? 44)
                        .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
            } else {
                Button(action: play) {
                    Label {
                        Text(localizedTitle)
                    } icon: {
                        Image(systemName: isPlaying ? "waveform" : "play.fill")
                    }
                    .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: prominent))
            }
        }
        .accessibilityLabel(localizedTitle)
        .onDisappear {
            if audioScope == nil {
                audio.stop(scope: fallbackAudioScope)
            }
        }
    }

    private func play() {
        audio.speak(hebrew, rate: rate ?? progress.speechRate, bundledOnly: bundledOnly,
                    allowDownloadedRecording: allowDownloadedRecording, scope: effectiveAudioScope,
                    recordingKey: recordingKey, indicator: playback)
    }
}

struct StudyCopyButton: View {
    @Environment(StudyProgress.self) private var progress
    @State private var copyID: UUID?

    let text: String
    var iconOnly = false

    var body: some View {
        if iconOnly {
            Button(action: copy) {
                Image(systemName: copyID == nil ? "doc.on.doc" : "checkmark")
                    .frame(width: 44, height: 44)
                    .contentShape(Rectangle())
            }
            .buttonStyle(.plain)
            .foregroundStyle(copyID == nil ? progress.theme.accent : progress.theme.success)
            .accessibilityLabel("复制希伯来语")
            .disabled(text.isEmpty)
            .onChange(of: text) { _, _ in copyID = nil }
            .task(id: copyID) {
                guard copyID != nil else { return }
                try? await Task.sleep(for: .seconds(1.5))
                if !Task.isCancelled { copyID = nil }
            }
        } else {
            Button("复制希伯来语", systemImage: "doc.on.doc", action: copy)
                .disabled(text.isEmpty)
        }
    }

    private func copy() {
        UIPasteboard.general.string = text
        if iconOnly { copyID = UUID() }
        if progress.hapticsEnabled {
            UINotificationFeedbackGenerator().notificationOccurred(.success)
        }
        UIAccessibility.post(notification: .announcement, argument: studyL10n("已复制到剪贴板"))
    }
}

extension View {
    func studyCopyMenu(_ text: String) -> some View {
        contextMenu {
            StudyCopyButton(text: text)
        }
    }
}

struct HebrewText: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var dynamicTypeSize
    let text: String
    var cursive = false
    var size: CGFloat = 26
    var style: Font.TextStyle = .body

    private var attributedText: AttributedString {
        var value = AttributedString(text)
        value.languageIdentifier = "he"
        return value
    }

    private var uiTextStyle: UIFont.TextStyle {
        switch style {
        case .largeTitle: .largeTitle
        case .title: .title1
        case .title2: .title2
        case .title3: .title3
        case .headline: .headline
        case .subheadline: .subheadline
        case .callout: .callout
        case .footnote: .footnote
        case .caption: .caption1
        case .caption2: .caption2
        default: .body
        }
    }

    var body: some View {
        let _ = dynamicTypeSize
        let scaledSize = UIFontMetrics(forTextStyle: uiTextStyle).scaledValue(for: size)
        Text(attributedText)
            .font(cursive ? .custom("GveretLevin-Regular", size: size, relativeTo: style)
                  : .system(size: scaledSize, weight: .semibold, design: .serif))
            .foregroundStyle(progress.theme.ink)
            .multilineTextAlignment(.center)
            .environment(\.layoutDirection, .rightToLeft)
            .speechSpellsOutCharacters(text.count == 1)
    }
}

struct MasteryPicker: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @Namespace private var masteryNamespace
    @Binding var value: Mastery

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text("掌握度").font(.caption.weight(.semibold)).foregroundStyle(progress.theme.mutedInk)
            let layout = typeSize.isAccessibilitySize ? AnyLayout(VStackLayout(spacing: 6)) : AnyLayout(HStackLayout(spacing: 4))
            layout {
                ForEach(Mastery.allCases) { level in
                    let isSelected = level == value
                    Button {
                        if progress.hapticsEnabled {
                            UISelectionFeedbackGenerator().selectionChanged()
                        }
                        if reduceMotion {
                            value = level
                        } else {
                            withAnimation(.spring(response: 0.28, dampingFraction: 0.78)) {
                                value = level
                            }
                        }
                    } label: {
                        Label(level.title, systemImage: level.symbol)
                            .font(.caption.weight(.semibold))
                            .multilineTextAlignment(.center)
                            .frame(maxWidth: .infinity, minHeight: 44)
                            .foregroundStyle(isSelected ? selectedForeground(for: level) : progress.theme.ink)
                            .background {
                                if isSelected {
                                    RoundedRectangle(cornerRadius: 12, style: .continuous)
                                        .fill(selectedBackground(for: level))
                                        .matchedGeometryEffect(id: "masteryPill", in: masteryNamespace)
                                }
                            }
                            .contentShape(Rectangle())
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(isSelected ? .isSelected : [])
                }
            }
            .padding(4)
            .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 15, style: .continuous))
        }
    }

    private func selectedForeground(for level: Mastery) -> Color {
        switch level {
        case .mastered: progress.theme.success
        case .learning: progress.theme.learningAction
        case .unlearned: progress.theme.ink
        }
    }

    private func selectedBackground(for level: Mastery) -> Color {
        switch level {
        case .mastered: progress.theme.successSurface
        case .learning: progress.theme.highlightedSurface
        case .unlearned: progress.theme.cardSurface
        }
    }
}

struct StudyActionBar<Content: View>: View {
    @ViewBuilder let content: () -> Content

    var body: some View {
        content()
            .frame(maxWidth: 620)
            .padding(.horizontal, 14)
            .padding(.vertical, 10)
            .studyGlassSurface(cornerRadius: 26, interactive: false)
            .padding(.horizontal, 14)
            .padding(.bottom, 6)
            .frame(maxWidth: .infinity)
    }
}

struct StudyAnswerButton: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let title: String
    let submitted: Bool
    let selected: Bool
    let correct: Bool
    var isHebrew = false
    var cursive = false
    var optionLabel: String?
    var playing = false
    let action: () -> Void

    private var surface: Color {
        if submitted && correct { return progress.theme.successSurface }
        if submitted && selected { return progress.theme.errorSurface }
        return selected ? progress.theme.highlightedSurface : progress.theme.cardSurface
    }

    var body: some View {
        Button(action: action) {
            HStack(spacing: 10) {
                if let optionLabel {
                    Text(optionLabel)
                        .font(.caption.monospaced().weight(.semibold))
                        .foregroundStyle(progress.theme.mutedInk)
                        .frame(width: 25, height: 25)
                        .background(progress.theme.insetSurface, in: Circle())
                        .accessibilityHidden(true)
                }
                if isHebrew { HebrewText(text: title, cursive: cursive, size: 28) }
                else { Text(title).foregroundStyle(progress.theme.ink) }
                Spacer()
                if playing {
                    Image(systemName: "speaker.wave.2.fill")
                        .foregroundStyle(progress.theme.learningAction)
                        .symbolEffect(.variableColor, isActive: !reduceMotion)
                        .accessibilityLabel("播放中")
                }
                if submitted && (selected || correct) {
                    Image(systemName: correct ? "checkmark.circle.fill" : "xmark.circle.fill")
                        .foregroundStyle(correct ? progress.theme.success : progress.theme.error)
                        .accessibilityLabel(correct ? "正确答案" : "答案有误")
                }
            }
            .padding(.horizontal, 12)
            .frame(minHeight: 48)
            .background(surface, in: RoundedRectangle(cornerRadius: 12))
            .overlay {
                RoundedRectangle(cornerRadius: 12)
                    .strokeBorder(selected ? progress.theme.accent : progress.theme.outline, lineWidth: 1)
                    .allowsHitTesting(false)
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .disabled(submitted)
        .accessibilityAddTraits(selected ? .isSelected : [])
    }
}

struct SpellingDiffView: View {
    @Environment(StudyProgress.self) private var progress
    let comparison: SpellingComparison

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 6) {
                    ForEach(comparison.tokens) { token in
                        VStack(spacing: 2) {
                            tokenChip(token)
                            Text("\(token.id + 1)")
                                .font(.caption2.weight(token.kind == .match ? .regular : .semibold).monospacedDigit())
                                .foregroundStyle(token.kind == .match ? progress.theme.mutedInk : progress.theme.error)
                        }
                    }
                }
                .padding(.vertical, 2)
            }
            .environment(\.layoutDirection, .rightToLeft)
            if !comparison.summary.isEmpty {
                Text(comparison.summary)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.error)
            }
        }
        .accessibilityElement(children: .combine)
        .accessibilityLabel(comparison.summary)
    }

    private func tokenChip(_ token: SpellingComparison.Token) -> some View {
        let shape = RoundedRectangle(cornerRadius: 8, style: .continuous)
        let tint = token.kind == .match ? progress.theme.success : progress.theme.error
        return Text(token.text)
            .font(.system(size: 22, weight: .semibold, design: .serif))
            .strikethrough(token.kind == .extra, color: progress.theme.error)
            .foregroundStyle(tint)
            .frame(minWidth: 30, minHeight: 34)
            .padding(.horizontal, 4)
            .background {
                if token.kind != .missing {
                    shape.fill(tint.opacity(token.kind == .match ? 0.14 : 0.16))
                }
            }
            .overlay {
                if token.kind == .missing {
                    shape.strokeBorder(tint.opacity(0.75), style: StrokeStyle(lineWidth: 1.2, dash: [3, 2]))
                } else {
                    shape.strokeBorder(tint.opacity(token.kind == .match ? 0.35 : 0.65), lineWidth: 1)
                }
            }
    }
}

struct StudyQuizFeedback: View {
    @Environment(StudyProgress.self) private var progress
    @AccessibilityFocusState(for: .voiceOver) private var focused: Bool
    @State private var didFocus = false
    let correct: Bool
    let solution: String
    var response: String?
    var explanation: String?
    var combo = 0
    var spellingComparison: SpellingComparison? = nil

    var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Label(correct ? (combo > 1 ? studyL10n("回答正确 · %lld 连击", combo) : studyL10n("回答正确")) : studyL10n("答案有误"),
                  systemImage: correct ? "checkmark.circle.fill" : "xmark.circle.fill")
                .font(.headline)
                .foregroundStyle(correct ? progress.theme.success : progress.theme.error)
            if !correct, let spellingComparison, !spellingComparison.isExactMatch {
                SpellingDiffView(comparison: spellingComparison)
            } else if !correct, let response {
                Text("你的答案  \(response)").foregroundStyle(progress.theme.mutedInk)
            }
            Text("正确答案  \(solution)")
            if let explanation, !explanation.isEmpty {
                Text(explanation).foregroundStyle(progress.theme.mutedInk)
            }
        }
        .font(.subheadline)
        .fixedSize(horizontal: false, vertical: true)
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(12)
        .background(correct ? progress.theme.successSurface : progress.theme.errorSurface, in: RoundedRectangle(cornerRadius: 12))
        .accessibilityElement(children: .combine)
        .accessibilityFocused($focused)
        .onAppear {
            guard !didFocus else { return }
            focused = true
            didFocus = true
        }
    }
}

extension View {
    func studyAnswerCelebration(_ celebration: StudyAnswerCelebration?) -> some View {
        overlay(alignment: .top) {
            StudyAnswerCelebrationOverlay(celebration: celebration)
                .padding(.top, 16)
                .allowsHitTesting(false)
                .accessibilityHidden(true)
        }
    }
}

private struct StudyAnswerCelebrationOverlay: View {
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var visible: StudyAnswerCelebration?
    let celebration: StudyAnswerCelebration?

    var body: some View {
        ZStack {
            if let visible {
                StudyAnswerToast(celebration: visible)
                    .id(visible.id)
                    .transition(reduceMotion ? .identity : .opacity)
            }
        }
        .task(id: celebration) {
            visible = celebration
            guard let celebration else { return }
            do {
                try await Task.sleep(for: .milliseconds(celebration.isMilestone ? 1_200 : 850))
            } catch {
                return
            }
            guard !Task.isCancelled else { return }
            withAnimation(reduceMotion ? nil : .easeOut(duration: 0.15)) { visible = nil }
        }
    }
}

private struct StudyAnswerToast: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    @State private var expanded = false
    let celebration: StudyAnswerCelebration

    var body: some View {
        let theme = progress.theme
        let tint = celebration.isMilestone ? theme.reminder : theme.success
        ZStack {
            if celebration.isMilestone && !reduceMotion {
                fireworks(colors: [theme.reminder, theme.success, theme.accent])
            }
            Label(celebration.combo > 1 ? studyL10n("%lld 连击", celebration.combo) : studyL10n("回答正确"),
                  systemImage: celebration.isMilestone ? "sparkles" : "hand.thumbsup.fill")
                .font(.subheadline.weight(.bold).monospacedDigit())
                .foregroundStyle(tint)
                .padding(.horizontal, 16)
                .padding(.vertical, 9)
                .background(celebration.isMilestone ? theme.reminderSurface : theme.successSurface, in: Capsule())
                .overlay { Capsule().strokeBorder(tint.opacity(0.22), lineWidth: 1) }
                .shadow(color: theme.cardShadow, radius: 4, y: 2)
                .scaleEffect(expanded || reduceMotion ? 1 : 0.74)
                .animation(reduceMotion ? nil : .spring(response: 0.32, dampingFraction: 0.58), value: expanded)
        }
        .onAppear { expanded = true }
    }

    private func fireworks(colors: [Color]) -> some View {
        ForEach(0..<12, id: \.self) { index in
            let angle = Double(index) * Double.pi / 6
            let radius = index.isMultiple(of: 2) ? 1.0 : 0.78
            let size: CGFloat = index.isMultiple(of: 3) ? 6 : 4
            Circle()
                .fill(colors[index % colors.count])
                .frame(width: size, height: size)
                .offset(x: expanded ? CGFloat(cos(angle) * 96 * radius) : 0,
                        y: expanded ? CGFloat(sin(angle) * 30 * radius) : 0)
                .animation(.easeOut(duration: 0.54), value: expanded)
                .opacity(expanded ? 0 : 1)
                .animation(.easeOut(duration: 0.45).delay(0.22), value: expanded)
        }
    }
}

func studyOptionLabel(_ index: Int) -> String {
    let labels = ["A", "B", "C", "D"]
    return labels.indices.contains(index) ? labels[index] : String(index + 1)
}

struct StudyQuizSummary: View {
    @Environment(StudyProgress.self) private var progress
    let title: String
    let correct: Int
    let answered: Int
    var message: String? = nil

    var body: some View {
        StudyCard(highlighted: true) {
            VStack(spacing: 14) {
                Image(systemName: "trophy")
                    .font(.largeTitle)
                    .foregroundStyle(progress.theme.reminder)
                    .accessibilityHidden(true)
                Text(studyL10n(title)).font(.title2.bold()).foregroundStyle(progress.theme.ink)
                Text("\(correct) / \(answered)")
                    .font(.title.bold().monospacedDigit())
                    .accessibilityLabel(studyL10n("答对 %lld 题，共 %lld 题", correct, answered))
                if let message {
                    Label(studyL10n(message), systemImage: "calendar")
                        .font(.subheadline)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            .multilineTextAlignment(.center)
            .frame(maxWidth: .infinity)
            .padding(.vertical, 22)
        }
    }
}
