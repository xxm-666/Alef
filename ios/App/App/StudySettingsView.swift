import PhotosUI
import SwiftUI
import UIKit
import UniformTypeIdentifiers

struct StudySettingsView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyPurchases.self) private var purchases
    @Environment(StudyFolderSyncManager.self) private var folderSync
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    @Environment(\.dynamicTypeSize) private var typeSize
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let content: StudyContent
    var onDismiss: (() -> Void)? = nil
    @State private var showsDisplay = false
    @State private var showsAvatarEditor = false

    var body: some View {
        StudyPage {
            HStack(alignment: .top, spacing: 12) {
                StudyHeading(title: "我的与配置", eyebrow: "个人与设置")
                if let onDismiss {
                    Button {
                        onDismiss()
                    } label: {
                        Text("完成")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(progress.theme.accent)
                            .padding(.horizontal, 14)
                            .frame(minHeight: 36)
                            .background(progress.theme.insetSurface, in: Capsule())
                    }
                    .buttonStyle(.plain)
                    .accessibilityLabel("关闭我的与配置")
                }
            }
            profileCard
            statistics
            if StudyDistribution.isAppStore {
                NavigationLink {
                    StudyFullEditionView()
                } label: {
                    StudyCard(padding: 10) {
                        StudyRow(title: "Alef 完整版",
                                 symbol: purchases.hasFullAccess ? "checkmark.seal.fill" : "lock.open",
                                 subtitle: purchases.hasFullAccess ? "已解锁 · 购买记录" : "一次购买 · 解锁全部课程")
                    }
                }
                .buttonStyle(.plain)
            }
            StudyCard(padding: 10) {
                NavigationLink {
                    StudyAchievementsView()
                } label: {
                    StudyRow(key: "学习成就", symbol: "trophy",
                             subtitle: "已解锁 \(progress.earnedAchievements.count) / \(StudyAchievement.allCases.count)")
                }
                .buttonStyle(.plain)
            }

            StudySectionTitle("学习偏好")
            learningSettings

            StudySectionTitle("外观与设备")
            StudyCard(padding: 10, spacing: 6) {
                HStack(spacing: 8) {
                    Text("界面与内容语言")
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer(minLength: 4)
                    Text(LocalizedStringKey(progress.appLanguage.title))
                        .font(.caption.weight(.medium))
                        .foregroundStyle(progress.theme.mutedInk)
                }
                .padding(.horizontal, 4)
                .padding(.top, 2)
                StudySegments(
                    title: "界面与内容语言",
                    options: StudyAppLanguage.allCases.map { ($0, $0.title) },
                    selection: Binding(get: { progress.appLanguage }, set: { progress.appLanguage = $0 }),
                    compact: true
                )
                .padding(.vertical, 2)
                Divider()
                HStack(spacing: 8) {
                    Text("外观主题")
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer(minLength: 4)
                    Text(LocalizedStringKey(progress.theme.title))
                        .font(.caption.weight(.medium))
                        .foregroundStyle(progress.theme.mutedInk)
                }
                .padding(.horizontal, 4)
                .padding(.top, 2)
                StudyThemeChoices()
                    .padding(.vertical, 4)
                Divider()
                NavigationLink {
                    StudyWidgetPreview(content: content)
                } label: {
                    StudyRow(title: "小组件", symbol: "square.grid.2x2",
                             badgeColors: progress.theme.indigoGradient)
                }
                .buttonStyle(.plain)
            }

            StudySectionTitle("语音与数据")
            StudyCard(padding: 10, spacing: 2) {
                NavigationLink {
                    StudySpeechView(content: content)
                } label: {
                    StudyRow(key: "发音与音效", symbol: "headphones", subtitle: "\(recordingCount) 段离线录音",
                             badgeColors: progress.theme.heroGradient)
                }
                .buttonStyle(.plain)
                Divider()
                NavigationLink {
                    StudyDownloadedAudioView(content: content)
                } label: {
                    StudyRow(title: "已下载音频清理", symbol: "arrow.down.circle", subtitle: downloadedAudioSubtitle,
                             badgeColors: progress.theme.warmGradient)
                }
                .buttonStyle(.plain)
                Divider()
                NavigationLink {
                    StudyAISettingsView()
                } label: {
                    StudyRow(title: StudyDistribution.isAppStore ? "本地语音识别" : "AI 与语音识别",
                             symbol: "waveform.badge.magnifyingglass",
                             subtitle: StudyDistribution.isAppStore ? "离线 Ivrit 跟读转写" : "本地离线识别与云端服务",
                             badgeColors: progress.theme.indigoGradient)
                }
                .buttonStyle(.plain)
                Divider()
                NavigationLink {
                    StudyBackupView()
                } label: {
                    StudyRow(title: "数据备份与恢复", symbol: "externaldrive", subtitle: backupSubtitle,
                             badgeColors: [progress.theme.success, progress.theme.accent])
                }
                .buttonStyle(.plain)
            }

            StudyCard(padding: 10) {
                NavigationLink {
                    StudyAboutView()
                } label: {
                    StudyRow(title: "关于 Alef", symbol: "info.circle", subtitle: "隐私政策、素材授权与支持")
                }
                .buttonStyle(.plain)
            }
        }
        .studyHome()
        .sheet(isPresented: $showsDisplay) {
            NavigationStack { StudyLetterDisplayView(content: content) }.presentationDragIndicator(.visible)
        }
        .sheet(isPresented: $showsAvatarEditor) {
            NavigationStack {
                StudyAvatarEditorSheet()
            }
            .tint(progress.theme.accent)
            .preferredColorScheme(progress.theme.preferredScheme)
            .presentationDragIndicator(.visible)
        }
    }

    private var profileCard: some View {
        let profile = progress.userProfile
        return StudyCard(padding: 13) {
            HStack(spacing: 13) {
                Button {
                    showsAvatarEditor = true
                } label: {
                    ZStack(alignment: .bottomTrailing) {
                        StudyAvatarView(profile: profile, size: 56)
                        Image(systemName: "camera.fill")
                            .font(.system(size: 10, weight: .bold))
                            .foregroundStyle(.white)
                            .frame(width: 22, height: 22)
                            .background(progress.theme.accent, in: Circle())
                            .overlay {
                                Circle().strokeBorder(progress.theme.cardSurface, lineWidth: 2)
                            }
                    }
                }
                .buttonStyle(.plain)
                .accessibilityLabel("编辑用户头像")

                VStack(alignment: .leading, spacing: 3) {
                    if profile.nickname.isEmpty || profile.nickname == "Alef 学习者" {
                        Text("Alef 学习者")
                            .font(.headline)
                            .foregroundStyle(progress.theme.ink)
                            .lineLimit(1)
                    } else {
                        Text(profile.nickname)
                            .font(.headline)
                            .foregroundStyle(progress.theme.ink)
                            .lineLimit(1)
                    }
                    Text(LocalizedStringKey(profile.usesCustomPhoto ? "已使用自定义照片头像" : "点按头像可上传照片或换徽章"))
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                        .lineLimit(1)
                }

                Spacer(minLength: 4)

                Button {
                    showsAvatarEditor = true
                } label: {
                    Text("编辑")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                        .padding(.horizontal, 12)
                        .frame(minHeight: 34)
                        .background(progress.theme.insetSurface, in: Capsule())
                }
                .buttonStyle(.plain)
            }
        }
    }

    private var recordingCount: Int { Set(content.audio.values).count }

    private var downloadedAudioSubtitle: String {
        let count = courseAudio.installed.count
        if count > 0 {
            let sizeText = StudyDownloadedAudioView.formatBytes(courseAudio.totalInstalledBytes)
            if courseAudio.isDownloading {
                return studyL10n("正在下载 %lld 个 · 已占用 %@", courseAudio.progress.count, sizeText)
            }
            return studyL10n("%lld 个音频包 · %@", count, sizeText)
        }
        if courseAudio.isDownloading {
            return studyL10n("正在下载 %lld 个音频包", courseAudio.progress.count)
        }
        return studyL10n("暂无已下载音频")
    }

    private var statistics: some View {
        let masteredLetters = progress.achievementProgress.masteredLetters
        let allUniqueWords = content.uniqueWords
        let learnedWordsCount = allUniqueWords.filter { progress.effectiveWordMastery($0.id) != .unlearned }.count
        let masteredWords = allUniqueWords.filter { progress.effectiveWordMastery($0.id) == .mastered }.count
        let dueCount = content.dueWords(in: progress).count + content.dueLetters(in: progress).count
        let stats = progress.statistics
        let columns = Array(repeating: GridItem(.flexible(), spacing: 10),
                            count: typeSize.isAccessibilitySize ? 1 : 2)
        return LazyVGrid(columns: columns, spacing: 10) {
            bentoStatCard(title: "连续学习", value: "\(stats.activeStreakDays()) 天",
                          detail: "今日练习 \(stats.reviewsToday) 次",
                          symbol: "flame.fill", tint: progress.theme.reminder)
            bentoStatCard(title: "掌握字母", value: "\(masteredLetters) / \(content.letters.count)",
                          detail: "基础字形与发音",
                          symbol: "character.book.closed.fill", tint: progress.theme.accent,
                          progressValue: Double(masteredLetters), progressTotal: Double(max(1, content.letters.count)))
            NavigationLink {
                LearnedWordsView(content: content)
            } label: {
                bentoStatCard(title: "已学习单词", value: "\(learnedWordsCount)",
                              detail: "已掌握 \(masteredWords) 词 · 查看 ›",
                              symbol: "checkmark.seal.fill", tint: progress.theme.success)
            }
            .buttonStyle(.plain)
            bentoStatCard(title: "到期与累计", value: "\(dueCount) 待练",
                          detail: "累计练习 \(stats.totalReviews) 次",
                          symbol: "chart.bar.fill", tint: progress.theme.learningAction)
        }
    }

    private func bentoStatCard(title: LocalizedStringKey, value: LocalizedStringKey, detail: LocalizedStringKey,
                               symbol: String, tint: Color,
                               progressValue: Double? = nil, progressTotal: Double? = nil) -> some View {
        StudyCard(padding: 13, spacing: 6) {
            HStack {
                Text(title)
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.mutedInk)
                Spacer(minLength: 0)
                Image(systemName: symbol)
                    .font(.subheadline)
                    .foregroundStyle(tint)
                    .accessibilityHidden(true)
            }
            Text(value)
                .font(.title3.weight(.bold).monospacedDigit())
                .foregroundStyle(progress.theme.ink)
            if let progressValue, let progressTotal {
                ProgressView(value: progressValue, total: progressTotal)
                    .tint(tint)
                    .accessibilityHidden(true)
            } else {
                Text(detail)
                    .font(.caption2)
                    .foregroundStyle(progress.theme.mutedInk)
            }
        }
        .accessibilityElement(children: .combine)
    }

    private var learningSettings: some View {
        @Bindable var progress = progress
        return StudyCard(padding: 10, spacing: 6) {
            VStack(alignment: .leading, spacing: 10) {
                HStack(spacing: 11) {
                    StudyIconBadge(symbol: "character.textbox", colors: progress.theme.heroGradient)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("希伯来语写法")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(progress.theme.ink)
                        Text("词库、短语、短文与今日记词")
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 6)
                    HebrewText(text: progress.showNiqqud ? "שָׁלוֹם" : "שלום",
                               cursive: progress.showCursive,
                               size: 20)
                        .padding(.horizontal, 11)
                        .padding(.vertical, 5)
                        .background(progress.theme.insetSurface,
                                    in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                        .overlay {
                            RoundedRectangle(cornerRadius: 10, style: .continuous)
                                .strokeBorder(progress.theme.outline.opacity(0.65), lineWidth: 1)
                                .allowsHitTesting(false)
                        }
                        .fixedSize()
                        .animation(reduceMotion ? nil : .easeInOut(duration: 0.2), value: progress.showNiqqud)
                        .animation(reduceMotion ? nil : .easeInOut(duration: 0.2), value: progress.showCursive)
                        .accessibilityLabel(
                            studyL10n("%@，%@预览", studyL10n(progress.showNiqqud ? "传统标音" : "现代无点"), studyL10n(progress.showCursive ? "手写体" : "印刷体"))
                        )
                }

                if typeSize.isAccessibilitySize {
                    VStack(alignment: .leading, spacing: 8) {
                        Text("标音")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                        StudySegments(title: "希伯来语写法",
                                      options: [(true, "传统标音"), (false, "现代无点")],
                                      selection: $progress.showNiqqud,
                                      compact: true)
                        Text("书体")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                        StudySegments(title: "希伯来语书体",
                                      options: [(false, "印刷体"), (true, "手写体")],
                                      selection: $progress.showCursive,
                                      compact: true)
                    }
                } else {
                    Grid(alignment: .leading, horizontalSpacing: 12, verticalSpacing: 8) {
                        GridRow {
                            Text("标音")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(progress.theme.mutedInk)
                            StudySegments(title: "希伯来语写法",
                                          options: [(true, "传统标音"), (false, "现代无点")],
                                          selection: $progress.showNiqqud,
                                          compact: true)
                        }
                        GridRow {
                            Text("书体")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(progress.theme.mutedInk)
                            StudySegments(title: "希伯来语书体",
                                          options: [(false, "印刷体"), (true, "手写体")],
                                          selection: $progress.showCursive,
                                          compact: true)
                        }
                    }
                }
            }
            .padding(.vertical, 2)
            Divider()
            Toggle(isOn: $progress.alphabetFromRight) {
                StudyRow(title: "字母从右向左排列", symbol: "arrow.left.arrow.right",
                         subtitle: progress.alphabetFromRight ? "RTL" : "LTR", chevron: false,
                         badgeColors: progress.theme.heroGradient)
            }
            .tint(progress.theme.primaryButton)
            Divider()
            Button { showsDisplay = true } label: {
                StudyRow(title: "字母卡片显示项", symbol: "rectangle.3.group",
                         badgeColors: progress.theme.indigoGradient)
            }
            .buttonStyle(.plain)
            Divider()
            NavigationLink {
                StudyReminderSettingsView(content: content)
            } label: {
                StudyRow(title: "学习提醒", symbol: "bell.badge", value: reminderSummary,
                         badgeColors: progress.theme.warmGradient)
            }
            .buttonStyle(.plain)
        }
    }

    private var reminderSummary: String {
        let pref = progress.reminderPreferences
        return pref.enabled ? "\(pref.timeText)\(pref.onlyWhenDue ? studyL10n(" · 到期时") : "")" : studyL10n("已关闭")
    }

    private var backupSubtitle: String? {
        switch folderSync.state {
        case .failed:
            return studyL10n("同步出错，点按查看详情")
        case .syncing:
            return studyL10n("正在同步 · %@", folderSync.folderName ?? "iCloud Drive")
        case .synced, .idle:
            return studyL10n("自动同步 · %@", folderSync.folderName ?? "iCloud Drive")
        case .unconfigured:
            return progress.backupReminderMessage()
        }
    }
}

private struct StudyAboutView: View {
    private let supportURL = URL(string: StudyDistribution.isAppStore
        ? "https://alef-hebrew-support.orderlygown2.chatgpt.site/" : "https://github.com/xxm-666/Alef/issues")!
    private let privacyPolicyURL = URL(string: "https://alef-hebrew-support.orderlygown2.chatgpt.site/privacy.html")!

    var body: some View {
        StudyPage {
            StudyCard(padding: 10, spacing: 2) {
                NavigationLink {
                    privacyPolicy
                } label: {
                    StudyRow(title: "隐私政策", symbol: "hand.raised")
                }
                .buttonStyle(.plain)
                Divider()
                NavigationLink {
                    credits
                } label: {
                    StudyRow(title: "素材来源与授权", symbol: "doc.text")
                }
                .buttonStyle(.plain)
                Divider()
                Link(destination: supportURL) {
                    StudyRow(title: "使用帮助与问题反馈", symbol: "questionmark.circle")
                }
                .buttonStyle(.plain)
            }
        }
        .studyDetail("关于 Alef")
    }

    private var privacyPolicy: some View {
        StudyPage {
            StudyCard {
                if let url = Bundle.main.url(forResource: "privacy", withExtension: "txt", subdirectory: "StudyAssets"),
                   let policy = try? String(contentsOf: url, encoding: .utf8) {
                    Text(policy).font(.subheadline).textSelection(.enabled)
                }
                if StudyDistribution.isAppStore {
                    Link("查看在线隐私政策", destination: privacyPolicyURL)
                }
                Link("联系 Alef 支持", destination: supportURL)
            }
        }
        .studyDetail("隐私政策")
    }

    private var credits: some View {
        StudyPage {
            StudyCard {
                StudySectionTitle("录音与经典选读")
                Text("录音和经典文本的作者、许可、原始链接和改编说明列在完整清单中。清单也包含侧载版使用的素材。")
                if let url = Bundle.main.url(forResource: "CREDITS", withExtension: "md", subdirectory: "StudyAssets/audio") {
                    ShareLink(item: url) {
                        Label("打开或保存完整授权清单", systemImage: "square.and.arrow.up")
                    }
                }
            }
            StudyCard {
                StudySectionTitle("词频与手写字体")
                Link("FrequencyWords 希伯来语词频（CC BY-SA 4.0）",
                     destination: URL(string: "https://github.com/hermitdave/FrequencyWords#license")!)
                Text("Alef 依据 OpenSubtitles 2018 词频排行生成常用程度与词包筛选。")
                Text("Gveret Levin 手写字体采用 SIL Open Font License 1.1。")
                if let url = Bundle.main.url(forResource: "GveretLevin-OFL", withExtension: "txt", subdirectory: "StudyAssets") {
                    ShareLink(item: url) {
                        Label("打开或保存字体许可", systemImage: "square.and.arrow.up")
                    }
                }
            }
            StudyCard {
                StudySectionTitle("本地离线语音识别")
                Link("ivrit.ai Whisper Large V3 Turbo（MIT）",
                     destination: URL(string: "https://huggingface.co/ivrit-ai/whisper-large-v3-turbo-ggml")!)
                Link("Tagidu Q5_0 量化权重（Apache 2.0）",
                     destination: URL(string: "https://huggingface.co/tagidu/ivrit-whisper-large-v3-turbo-ggml-quantized")!)
                Link("whisper.cpp 推理引擎（MIT）",
                     destination: URL(string: "https://github.com/ggml-org/whisper.cpp")!)
                Text("启用本地识别后，跟读音频完全在设备本地转写，不会上传至外部服务器。")
            }
        }
        .font(.subheadline)
        .studyDetail("素材来源与授权")
    }
}

private struct StudyReminderSettingsView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyReminderManager.self) private var reminders
    @Environment(\.openURL) private var openURL
    @Environment(\.scenePhase) private var scenePhase
    let content: StudyContent
    @State private var deniedAlert = false

    private var pref: ReminderPreferences { progress.reminderPreferences }

    private var enabledBinding: Binding<Bool> {
        Binding(
            get: { pref.enabled && StudyReminderManager.isAuthorized(reminders.authorizationStatus) },
            set: { nextValue in
                if !nextValue {
                    var updated = pref
                    updated.enabled = false
                    progress.reminderPreferences = updated
                    return
                }
                Task {
                    await reminders.refreshAuthorizationStatus()
                    if reminders.authorizationStatus == .denied {
                        deniedAlert = true
                        return
                    }
                    let granted = StudyReminderManager.isAuthorized(reminders.authorizationStatus)
                        ? true
                        : await reminders.requestAuthorization()
                    var updated = progress.reminderPreferences
                    updated.enabled = granted
                    progress.reminderPreferences = updated
                    if !granted { deniedAlert = true }
                }
            }
        )
    }

    private var timeBinding: Binding<Date> {
        Binding(
            get: { pref.date() },
            set: { newDate in
                var updated = pref
                updated.setTime(from: newDate)
                progress.reminderPreferences = updated
            }
        )
    }

    private var onlyWhenDueBinding: Binding<Bool> {
        Binding(
            get: { pref.onlyWhenDue },
            set: { value in
                var updated = pref
                updated.onlyWhenDue = value
                progress.reminderPreferences = updated
            }
        )
    }

    var body: some View {
        StudyPage {
            StudyCard {
                Toggle(isOn: enabledBinding) {
                    StudyRow(title: "每日学习提醒", symbol: "bell.badge",
                             subtitle: "离线本地推送，不会上传学习数据", chevron: false)
                }
                .tint(progress.theme.primaryButton)
                if pref.enabled {
                    Divider()
                    DatePicker("提醒时间", selection: timeBinding, displayedComponents: .hourAndMinute)
                        .font(.subheadline.weight(.medium))
                        .foregroundStyle(progress.theme.ink)
                    Divider()
                    Toggle(isOn: onlyWhenDueBinding) {
                        StudyRow(title: "仅在有到期复习时提醒", symbol: "calendar.badge.clock",
                                 subtitle: "无到期单词或字母时不打扰", chevron: false)
                    }
                    .tint(progress.theme.primaryButton)
                }
            }

            if reminders.authorizationStatus == .denied {
                StudyNotice(title: "系统通知权限未开启", symbol: "bell.slash",
                            note: "请在系统设置中允许 Alef 发送通知。", reminder: true)
                Button {
                    if let url = URL(string: UIApplication.openSettingsURLString) { openURL(url) }
                } label: {
                    Label("前往系统设置开启", systemImage: "arrow.up.forward.app").frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
            }

            if let error = reminders.lastError {
                StudyNotice(title: "提醒安排失败", symbol: "exclamationmark.triangle", note: error, reminder: true)
            }

            if pref.enabled, StudyReminderManager.isAuthorized(reminders.authorizationStatus) {
                if let date = reminders.nextScheduledDate {
                    StudyNotice(title: "下次提醒", symbol: "calendar.badge.clock",
                                note: date.formatted(.dateTime.month().day().hour().minute()))
                } else if pref.onlyWhenDue, reminders.lastError == nil,
                          content.reminderReviews(in: progress).earliest == nil {
                    StudyNotice(title: "暂无复习排程", symbol: "calendar",
                                note: "加入学习内容后，将按下次到期时间安排提醒。")
                }
            }
        }
        .studyDetail("学习提醒")
        .task { await reminders.refreshAuthorizationStatus() }
        .onChange(of: scenePhase) { _, phase in
            if phase == .active {
                Task { await reminders.refreshAuthorizationStatus() }
            }
        }
        .alert("需要通知权限", isPresented: $deniedAlert) {
            Button("取消", role: .cancel) {}
            Button("去设置") {
                if let url = URL(string: UIApplication.openSettingsURLString) { openURL(url) }
            }
        } message: {
            Text("请在「设置 → Alef → 通知」中开启允许通知，才能按计划收到学习提醒。")
        }
    }
}

private struct StudyAppearanceView: View {
    @Environment(\.dismiss) private var dismiss

    var body: some View {
        StudyPage {
            StudyCard { StudyThemeChoices() }
            StudyNotice(title: "跟随系统", symbol: "circle.lefthalf.filled", note: "根据 iOS 外观在暖白与深色之间切换。")
        }
        .studyDetail("外观主题")
        .toolbar {
            ToolbarItem(placement: .confirmationAction) { Button("完成") { dismiss() } }
        }
    }
}

private struct StudyThemeChoices: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dynamicTypeSize) private var typeSize

    var body: some View {
        let count = typeSize.isAccessibilitySize ? 2 : (typeSize >= .xLarge ? 3 : 6)
        LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 4), count: count), spacing: 6) {
            ForEach(StudyTheme.allCases) { theme in
                Button {
                    progress.theme = theme
                } label: {
                    VStack(spacing: 4) {
                        Circle()
                            .fill(swatch(theme))
                            .frame(width: 27, height: 27)
                            .overlay { Circle().strokeBorder(progress.theme.outline, lineWidth: 1) }
                            .overlay {
                                if progress.theme == theme {
                                    Image(systemName: "checkmark")
                                        .font(.caption.weight(.bold))
                                        .foregroundStyle(theme == .dark ? Color.white : Color.black)
                                }
                            }
                        Text(LocalizedStringKey(theme == .system ? "系统" : theme.title)).font(.caption2.weight(.medium))
                            .foregroundStyle(progress.theme.ink)
                    }
                    .multilineTextAlignment(.center)
                    .frame(maxWidth: .infinity, minHeight: 53)
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(theme.title)
                .accessibilityAddTraits(progress.theme == theme ? .isSelected : [])
            }
        }
    }

    private func swatch(_ theme: StudyTheme) -> Color {
        switch theme {
        case .system: Color(red: 0.71, green: 0.88, blue: 0.87)
        case .white: .white
        case .parchment: Color(red: 0.92, green: 0.86, blue: 0.76)
        case .rose: Color(red: 0.95, green: 0.81, blue: 0.85)
        case .violet: Color(red: 0.86, green: 0.81, blue: 0.94)
        case .dark: Color(red: 0.10, green: 0.11, blue: 0.13)
        }
    }
}

private struct StudySpeechView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let content: StudyContent

    var body: some View {
        StudyPage {
            StudyCard { StudySpeechControls() }
            StudyCard(padding: 10) {
                NavigationLink {
                    StudyDownloadedAudioView(content: content)
                } label: {
                    StudyRow(
                        title: "已下载音频清理",
                        symbol: "arrow.down.circle",
                        subtitle: courseAudio.installed.isEmpty
                            ? studyL10n("暂无已下载音频")
                            : studyL10n("%lld 个音频包 · %@", courseAudio.installed.count, StudyDownloadedAudioView.formatBytes(courseAudio.totalInstalledBytes)),
                        badgeColors: progress.theme.warmGradient
                    )
                }
                .buttonStyle(.plain)
            }
            StudyNotice(title: studyL10n("%lld 段内置离线录音", Set(content.audio.values).count), symbol: "waveform",
                        note: progress.prefersRecordings
                            ? "有录音时优先播放录音，缺少录音时使用 iOS 希伯来语语音。"
                            : "优先使用 iOS 希伯来语语音。系统语音不可用时会尝试播放内置音频。")
            StudyNotice(title: "练习音频", symbol: "info.circle",
                        note: "单词听力和拼读示范使用内置音频。情景短语的慢速按钮固定为 0.68×。")
        }
        .studyDetail("发音与音效")
    }
}

private struct StudyDownloadedAudioView: View {
    private struct InstalledPackItem: Identifiable {
        let id: String
        let title: String
        let bytes: Int64
        let recordingCount: Int
    }

    private struct InstalledPackGroup: Identifiable {
        let id: String
        let title: String
        let subtitle: String
        let symbol: String
        let items: [InstalledPackItem]

        var totalBytes: Int64 {
            items.reduce(into: Int64(0)) { $0 += $1.bytes }
        }
    }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    @Environment(\.accessibilityReduceMotion) private var reduceMotion
    let content: StudyContent

    @State private var expandedGroupIDs: Set<String> = []
    @State private var showsClearAllConfirm = false
    @State private var pendingGroupClear: InstalledPackGroup?
    @State private var feedbackMessage: String?
    @State private var feedbackIsError = false

    static func formatBytes(_ bytes: Int64) -> String {
        guard bytes > 0 else { return "0 KB" }
        let formatter = ByteCountFormatter()
        formatter.allowedUnits = [.useKB, .useMB, .useGB]
        formatter.countStyle = .file
        formatter.includesUnit = true
        formatter.isAdaptive = true
        return formatter.string(fromByteCount: bytes)
    }

    var body: some View {
        let groups = buildGroups()
        let hasInstalled = !courseAudio.installed.isEmpty
        let hasActiveOrInstalled = hasInstalled || courseAudio.isDownloading
        let totalSizeText = Self.formatBytes(courseAudio.totalInstalledBytes)

        StudyPage {
            StudyCard(padding: 14, spacing: 12) {
                HStack(spacing: 12) {
                    StudyIconBadge(symbol: "internaldrive", colors: progress.theme.heroGradient)
                    VStack(alignment: .leading, spacing: 2) {
                        Text("已下载的离线音频")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                        Text("课程单元与词包音频缓存")
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    Spacer(minLength: 4)
                    Text(totalSizeText)
                        .font(.title3.weight(.bold).monospacedDigit())
                        .foregroundStyle(hasInstalled ? progress.theme.accent : progress.theme.mutedInk)
                }

                HStack(spacing: 8) {
                    summaryPill(title: "音频包", value: "\(courseAudio.installed.count)")
                    summaryPill(title: "录音段数", value: "\(courseAudio.totalInstalledRecordings)")
                    if courseAudio.isDownloading {
                        summaryPill(title: "下载中", value: "\(courseAudio.progress.count)")
                    }
                }

                Toggle("打开学习包时自动下载离线音频", isOn: Binding(
                    get: { courseAudio.automaticDownloadsEnabled },
                    set: { courseAudio.automaticDownloadsEnabled = $0 }
                ))
                .font(.subheadline)
                .frame(minHeight: 44)

                if let feedbackMessage {
                    HStack(spacing: 7) {
                        Image(systemName: feedbackIsError ? "exclamationmark.triangle.fill" : "checkmark.circle.fill")
                            .font(.caption)
                        Text(feedbackMessage)
                            .font(.caption.weight(.medium))
                            .fixedSize(horizontal: false, vertical: true)
                    }
                    .foregroundStyle(feedbackIsError ? progress.theme.error : progress.theme.success)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 8)
                    .frame(maxWidth: .infinity, alignment: .leading)
                    .background(
                        feedbackIsError ? progress.theme.errorSurface : progress.theme.successSurface,
                        in: RoundedRectangle(cornerRadius: 10, style: .continuous)
                    )
                }

                Button(role: .destructive) {
                    showsClearAllConfirm = true
                } label: {
                    Label(
                        hasInstalled ? studyL10n("清理全部已下载音频（%@）", totalSizeText) : studyL10n("取消排队中的音频下载"),
                        systemImage: "trash"
                    )
                    .font(.subheadline.weight(.semibold))
                    .frame(maxWidth: .infinity, minHeight: 44)
                    .foregroundStyle(hasActiveOrInstalled ? progress.theme.error : progress.theme.mutedInk)
                    .background(
                        hasActiveOrInstalled ? progress.theme.errorSurface : progress.theme.insetSurface,
                        in: RoundedRectangle(cornerRadius: 13, style: .continuous)
                    )
                    .overlay(
                        RoundedRectangle(cornerRadius: 13, style: .continuous)
                            .strokeBorder(
                                hasActiveOrInstalled ? progress.theme.error.opacity(0.3) : progress.theme.outline.opacity(0.6),
                                lineWidth: 1
                            )
                    )
                }
                .buttonStyle(.plain)
                .disabled(!hasActiveOrInstalled)
            }

            if groups.isEmpty {
                StudyNotice(
                    title: courseAudio.isDownloading ? "正在后台下载离线音频" : "当前没有可清理的下载音频",
                    symbol: courseAudio.isDownloading ? "arrow.down.circle" : "checkmark.circle",
                    note: courseAudio.isDownloading
                        ? "下载完成后的音频包会显示在这里，随时可以按阶段或全部清理。"
                        : "当你学习系统课程单元或下载词库音频包时，相关离线文件会显示在这里，随时可以释放空间。"
                )
            } else {
                ForEach(groups) { group in
                    groupCard(group)
                }
            }

            StudyNotice(
                title: "清理说明",
                symbol: "info.circle",
                note: "清理仅移除从云端下载的课程与词包音频，不会影响学习进度、收藏记录、App 内置基础发音或本地离线语音识别模型；需要时可随时重新下载。"
            )
        }
        .studyDetail("已下载音频清理")
        .confirmationDialog("清理全部已下载音频？", isPresented: $showsClearAllConfirm, titleVisibility: .visible) {
            Button(studyL10n("清理全部（释放 %@）", totalSizeText), role: .destructive) {
                let count = courseAudio.installed.count
                let freed = totalSizeText
                let ok = courseAudio.removeAll()
                if ok { expandedGroupIDs.removeAll() }
                feedbackIsError = !ok
                feedbackMessage = ok
                    ? (count > 0 ? studyL10n("已清理 %lld 个音频包，释放 %@ 空间。", count, freed) : studyL10n("已取消全部待下载任务。"))
                    : studyL10n("部分文件清理失败，请稍后重试。")
            }
            Button("取消", role: .cancel) {}
        } message: {
            Text("将删除所有已下载的课程单元与词包音频，并取消正在进行的下载任务。不会影响学习进度和内置基础发音。")
        }
        .confirmationDialog(
            studyL10n("清理「%@」？", pendingGroupClear?.title ?? ""),
            isPresented: Binding(
                get: { pendingGroupClear != nil },
                set: { if !$0 { pendingGroupClear = nil } }
            ),
            titleVisibility: .visible
        ) {
            if let group = pendingGroupClear {
                Button(studyL10n("清理本组（释放 %@）", Self.formatBytes(group.totalBytes)), role: .destructive) {
                    let removed = courseAudio.remove(unitIDs: group.items.map(\.id))
                    let freed = Self.formatBytes(group.totalBytes)
                    if removed > 0 { expandedGroupIDs.remove(group.id) }
                    feedbackIsError = removed == 0
                    feedbackMessage = removed > 0
                        ? studyL10n("已清理「%@」中的 %lld 个音频包（约 %@）。", group.title, removed, freed)
                        : studyL10n("本组音频当前无法清理，请等待下载完成后再试。")
                    pendingGroupClear = nil
                }
            }
            Button("取消", role: .cancel) { pendingGroupClear = nil }
        } message: {
            Text("清理后可随时在对应课程或词库页面重新下载，不会影响学习进度。")
        }
    }

    private func summaryPill(title: String, value: String) -> some View {
        HStack(spacing: 4) {
            Text(LocalizedStringKey(title))
                .foregroundStyle(progress.theme.mutedInk)
            Text(value)
                .fontWeight(.bold)
                .monospacedDigit()
                .foregroundStyle(progress.theme.ink)
        }
        .font(.caption)
        .padding(.horizontal, 10)
        .padding(.vertical, 5)
        .background(progress.theme.insetSurface, in: Capsule())
    }

    private func toggleGroup(_ id: String) {
        let update = {
            if expandedGroupIDs.contains(id) {
                expandedGroupIDs.remove(id)
            } else {
                expandedGroupIDs.insert(id)
            }
        }
        if reduceMotion {
            update()
        } else {
            withAnimation(.easeInOut(duration: 0.2)) { update() }
        }
    }

    private func groupCard(_ group: InstalledPackGroup) -> some View {
        let isExpanded = expandedGroupIDs.contains(group.id)
        return StudyCard(padding: 12, spacing: 8) {
            HStack(alignment: .center, spacing: 8) {
                Button {
                    toggleGroup(group.id)
                } label: {
                    HStack(alignment: .center, spacing: 10) {
                        StudyIconBadge(symbol: group.symbol, colors: progress.theme.indigoGradient)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(group.title)
                                .font(.subheadline.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                                .multilineTextAlignment(.leading)
                            Text(studyL10n("%lld 个音频包 · %@", group.items.count, Self.formatBytes(group.totalBytes)))
                                .font(.caption)
                                .monospacedDigit()
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        Spacer(minLength: 4)
                        Image(systemName: isExpanded ? "chevron.up" : "chevron.down")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                            .frame(width: 24, height: 24)
                            .background(progress.theme.insetSurface, in: Circle())
                    }
                    .contentShape(Rectangle())
                }
                .buttonStyle(.plain)
                .accessibilityLabel(studyL10n("%@，%lld 个音频包，%@，%@单元列表", group.title, group.items.count, Self.formatBytes(group.totalBytes), studyL10n(isExpanded ? "收起" : "展开")))

                Button {
                    pendingGroupClear = group
                } label: {
                    Text("清理本组")
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(progress.theme.error)
                        .padding(.horizontal, 10)
                        .padding(.vertical, 6)
                        .background(progress.theme.errorSurface, in: Capsule())
                }
                .buttonStyle(.plain)
                .frame(minHeight: 36)
            }

            if isExpanded {
                Divider()

                ForEach(Array(group.items.enumerated()), id: \.element.id) { index, item in
                    if index > 0 { Divider() }
                    let downloading = courseAudio.isDownloading(item.id)
                    HStack(spacing: 10) {
                        VStack(alignment: .leading, spacing: 2) {
                            Text(item.title)
                                .font(.subheadline.weight(.medium))
                                .foregroundStyle(progress.theme.ink)
                            Text(studyL10n("%lld 段录音 · %@", item.recordingCount, Self.formatBytes(item.bytes)))
                                .font(.caption)
                                .monospacedDigit()
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        Spacer(minLength: 4)
                        if downloading {
                            ProgressView()
                                .controlSize(.small)
                                .tint(progress.theme.accent)
                                .frame(width: 44, height: 44)
                        } else {
                            Button(role: .destructive) {
                                let sizeText = Self.formatBytes(item.bytes)
                                let removed = courseAudio.remove(unitIDs: [item.id])
                                feedbackIsError = removed == 0
                                feedbackMessage = removed > 0
                                    ? studyL10n("已删除「%@」，释放 %@。", item.title, sizeText)
                                    : studyL10n("暂时无法删除「%@」。", item.title)
                            } label: {
                                Image(systemName: "trash")
                                    .font(.subheadline)
                                    .foregroundStyle(progress.theme.error)
                                    .frame(width: 44, height: 44)
                                    .contentShape(Rectangle())
                            }
                            .buttonStyle(.plain)
                            .accessibilityLabel(studyL10n("删除 %@", item.title))
                        }
                    }
                }
            }
        }
    }

    private func buildGroups() -> [InstalledPackGroup] {
        let installed = courseAudio.installed
        guard !installed.isEmpty else { return [] }

        let wordPackTitles: [String: String] = {
            var map: [String: String] = [:]
            for pack in StudyWordPack.catalog + StudyWordPack.legacyCatalog {
                if let audioID = pack.offlineAudioPackID, map[audioID] == nil {
                    map[audioID] = pack.title
                }
            }
            return map
        }()

        var libraryItems: [InstalledPackItem] = []
        var courseBuckets: [String: [InstalledPackItem]] = [:]
        var otherItems: [InstalledPackItem] = []

        for unitID in installed.keys.sorted() {
            guard let pack = installed[unitID] else { continue }
            let bytes = Int64(pack.offer.bytes)
            let count = pack.offer.recordingCount
            if unitID.hasPrefix("pack-") {
                let title = wordPackTitles[unitID].map(studyL10n) ?? unitID
                libraryItems.append(InstalledPackItem(id: unitID, title: title, bytes: bytes, recordingCount: count))
            } else if let split = parseCourseUnitID(unitID) {
                let title = studyL10n("%@ 第 %lld 单元", split.stageCode, split.unitNumber)
                courseBuckets[split.stageID, default: []].append(
                    InstalledPackItem(id: unitID, title: title, bytes: bytes, recordingCount: count)
                )
            } else {
                otherItems.append(InstalledPackItem(id: unitID, title: unitID, bytes: bytes, recordingCount: count))
            }
        }

        var groups: [InstalledPackGroup] = []
        if !libraryItems.isEmpty {
            groups.append(InstalledPackGroup(
                id: "library",
                title: studyL10n("词库与阅读音频包"),
                subtitle: studyL10n("高频词包、主题词包与分级阅读"),
                symbol: "books.vertical",
                items: libraryItems
            ))
        }

        var emittedStages: Set<String> = []
        for summary in content.courseCatalog {
            let stageKey = summary.code.lowercased()
            guard let items = courseBuckets[stageKey], !items.isEmpty else { continue }
            emittedStages.insert(stageKey)
            groups.append(InstalledPackGroup(
                id: "course-\(stageKey)",
                title: "\(summary.code) · \(summary.shortTitle)",
                subtitle: summary.title,
                symbol: "graduationcap",
                items: items
            ))
        }

        for stageKey in courseBuckets.keys.sorted() where !emittedStages.contains(stageKey) {
            guard let items = courseBuckets[stageKey], !items.isEmpty else { continue }
            groups.append(InstalledPackGroup(
                id: "course-\(stageKey)",
                title: studyL10n("%@ 课程音频", stageKey.uppercased()),
                subtitle: studyL10n("系统课程单元"),
                symbol: "graduationcap",
                items: items
            ))
        }

        if !otherItems.isEmpty {
            groups.append(InstalledPackGroup(
                id: "other",
                title: studyL10n("其他已下载音频"),
                subtitle: studyL10n("离线音频包"),
                symbol: "waveform",
                items: otherItems
            ))
        }

        return groups
    }

    private func parseCourseUnitID(_ unitID: String) -> (stageID: String, stageCode: String, unitNumber: Int)? {
        guard let range = unitID.range(of: "-u", options: .backwards) else { return nil }
        let stageID = String(unitID[..<range.lowerBound]).lowercased()
        let numberPart = String(unitID[range.upperBound...])
        guard !stageID.isEmpty, let unitNumber = Int(numberPart) else { return nil }
        let stageCode = content.courseCatalog.first { $0.code.lowercased() == stageID }?.code ?? stageID.uppercased()
        return (stageID, stageCode, unitNumber)
    }
}

private struct StudySpeechControls: View {
    @Environment(StudyProgress.self) private var progress

    var body: some View {
        @Bindable var progress = progress
        VStack(alignment: .leading, spacing: 7) {
            LabeledContent {
                Text("\(progress.speechRate.formatted(.number.precision(.fractionLength(2))))×")
                    .monospacedDigit()
                    .fontWeight(.semibold)
                    .foregroundStyle(progress.theme.accent)
            } label: {
                Label("全局发音速度", systemImage: "speedometer")
            }
            .font(.subheadline)
            Slider(value: $progress.speechRate, in: 0.5...1.5, step: 0.05) { Text("全局发音速度") }
                .frame(minHeight: 44)
            HStack {
                Text("0.50×")
                Spacer()
                Text("1.50×")
            }
            .font(.caption)
            .foregroundStyle(progress.theme.mutedInk)
            .accessibilityHidden(true)
            PronunciationButton(hebrew: "שָׁלוֹם", title: "试听发音")
            Toggle(isOn: $progress.prefersRecordings) { Label("优先离线录音", systemImage: "waveform") }
                .frame(minHeight: 44)
            Toggle(isOn: $progress.feedbackEnabled) { Label("答题与翻卡音效", systemImage: "bell") }
                .frame(minHeight: 44)
            Toggle(isOn: $progress.hapticsEnabled) { Label("触感反馈", systemImage: "iphone.radiowaves.left.and.right") }
                .frame(minHeight: 44)
        }
        .tint(progress.theme.primaryButton)
    }
}

private struct StudyWidgetPreview: View {
    @Environment(StudyProgress.self) private var progress
    let content: StudyContent

    var body: some View {
        let learnedIDs = progress.learnedWidgetWordIDs
        let vocabulary = content.words.map {
            StudyWidgetWord(id: $0.id, hebrew: $0.hebrew, transliteration: $0.transliteration, meaningZh: $0.meaningZh)
        }
        let candidates = StudyWidgetWords.candidates(for: learnedIDs, in: vocabulary)
        TimelineView(.everyMinute) { timeline in
            let word = StudyWidgetWords.word(on: timeline.date, from: candidates)
            StudyPage {
                StudySectionTitle("主屏幕小组件")
                Button { openWidgetWord(word) } label: {
                    StudyWidgetWordCard(word: word)
                        .padding(14)
                        .frame(width: 154, height: 154)
                        .background { DailyLetterBackground() }
                        .clipShape(RoundedRectangle(cornerRadius: 24))
                }
                .buttonStyle(.plain)
                .frame(maxWidth: .infinity)

                StudySectionTitle("锁屏小组件")
                Button { openWidgetWord(word) } label: {
                    StudyCard {
                        HStack(spacing: 16) {
                            StudyWidgetWordAccessory(word: word, style: .circular)
                                .frame(width: 60, height: 60)
                                .background(progress.theme.insetSurface, in: Circle())
                            StudyWidgetWordAccessory(word: word, style: .rectangular)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 8)
                                .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12))
                        }
                        .foregroundStyle(progress.theme.ink)
                    }
                }
                .buttonStyle(.plain)
                if StudyWidgetWords.snapshotURL == nil {
                    StudyNotice(title: "此安装未启用学习记录共享",
                                symbol: "info.circle",
                                note: "桌面和锁屏组件需要主应用与组件使用同一个 App Group。")
                }
                StudySectionTitle("可添加的小组件")
                StudyCard(padding: 10, spacing: 2) {
                    StudyRow(title: "已学单词", symbol: "text.book.closed",
                             subtitle: "每两小时轮换 · 支持主屏幕和锁屏", chevron: false)
                    Divider()
                    StudyRow(title: "每日单词", symbol: "calendar",
                             subtitle: "每天从完整词库选一个词 · 主屏幕小号、中号", chevron: false)
                    Divider()
                    StudyRow(title: "字母速查", symbol: "rectangle.grid.3x2",
                             subtitle: "主屏幕中号 · 查看全部 22 个字母", chevron: false)
                    Divider()
                    StudyRow(title: "学习快捷入口", symbol: "pencil",
                             subtitle: "主屏幕小号、中号 · 快速进入练习", chevron: false)
                }
                StudyCard {
                    StudySectionTitle("添加方式")
                    Text("主屏幕：长按主屏幕，点左上角「编辑 → 添加小组件」，搜索「Alef」。")
                        .font(.subheadline)
                    Text("锁屏：长按锁定屏幕 → 自定 → 点击锁屏时间下方小组件区并搜索「Alef」。")
                        .font(.subheadline)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
        }
        .studyDetail("小组件")
    }

    private func openWidgetWord(_ word: StudyWidgetWord?) {
        progress.widgetRequest = word.map { .word($0.id) } ?? .tab(.words)
    }
}

struct StudyLetterDisplayView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dismiss) private var dismiss
    let content: StudyContent
    @State private var draft: [String: Bool]?
    @State private var editingCustom = false

    private let displayOptions = [
        ("showBlock", "印刷体"), ("showCursive", "手写体"), ("showSofit", "词尾形"),
        ("showBegadkefat", "达盖什字形"), ("showHebrewName", "希伯来语名称"),
        ("showEnglishName", "英文名称"), ("showChineseName", "中文名称"),
        ("showModernSound", "现代读音"), ("showBiblicalDiff", "古典读音"),
        ("showTransliteration", "音译"), ("showGematria", "Gematria 字母数值"),
        ("showMastery", "掌握度"), ("showCategoryBadges", "字母分类")
    ]

    private var config: [String: Bool] { draft ?? content.letterDisplay(in: progress) }
    private var scholar: [String: Bool] {
        content.displayPresets.first { $0.id == "scholar" }?.config ?? content.defaultDisplay
    }
    private var selectedPreset: String {
        if editingCustom { return "custom" }
        if config == content.introductoryDisplay { return "beginner" }
        if config == scholar { return "scholar" }
        return "custom"
    }

    var body: some View {
        StudyPage {
            StudySegments(title: "显示预设", options: [("beginner", "入门"), ("scholar", "精学"), ("custom", "自定义")],
                          selection: Binding(get: { selectedPreset }, set: { preset in
                editingCustom = preset == "custom"
                if preset == "beginner" { draft = content.introductoryDisplay }
                if preset == "scholar" { draft = scholar }
            }))
            if let example = content.letters.first(where: { $0.id == "kaf" }) ?? content.letters.first {
                let detailed = LetterTileContent.isDetailed(config)
                StudySectionTitle("卡片预览")
                HStack {
                    Spacer(minLength: 0)
                    StudyCard(highlighted: true, padding: detailed ? 10 : 8) {
                        LetterTileContent(letter: example, options: config,
                                          mastery: progress.effectiveLetterMastery(example.id),
                                          proficiency: progress.letterProficiency(example.id))
                    }
                    .frame(maxWidth: detailed ? 210 : 116)
                    .overlay {
                        RoundedRectangle(cornerRadius: 20, style: .continuous)
                            .strokeBorder(progress.theme.accent.opacity(0.72), lineWidth: 1.5)
                    }
                    Spacer(minLength: 0)
                }
            }
            StudyCard {
                ForEach(Array(displayOptions.prefix(8)), id: \.0) { key, title in
                    displayToggle(key, title: title)
                }
                Text("至少保留一种字形。").font(.caption).foregroundStyle(progress.theme.mutedInk)
            }
            StudyCard {
                DisclosureGroup("更多显示项 · 5 项") {
                    ForEach(Array(displayOptions.dropFirst(8)), id: \.0) { key, title in
                        displayToggle(key, title: title)
                    }
                    Menu {
                        ForEach(content.displayPresets.filter { ["writing", "quiz_mask"].contains($0.id) }) { preset in
                            Button(preset.label) {
                                editingCustom = true
                                draft = content.displayWithGlyph(preset.config)
                            }
                        }
                    } label: {
                        Label("其他预设", systemImage: "rectangle.3.group").frame(minHeight: 44)
                    }
                }
            }
        }
        .studyDetail("定制字母卡片")
        .toolbar {
            ToolbarItem(placement: .cancellationAction) { Button("取消") { dismiss() } }
            ToolbarItem(placement: .confirmationAction) { Button("完成", action: save) }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            StudyActionBar {
                Button(action: save) { Text("应用到字母表").frame(maxWidth: .infinity) }
                    .buttonStyle(StudyButtonStyle(prominent: true))
            }
        }
    }

    private func displayToggle(_ key: String, title: String) -> some View {
        let otherGlyph = key == "showBlock" ? "showCursive" : "showBlock"
        let glyph = key == "showBlock" || key == "showCursive"
        return Toggle(LocalizedStringKey(title), isOn: Binding(get: { config[key] == true }, set: { enabled in
            var options = config
            options[key] = enabled
            draft = content.displayWithGlyph(options)
            editingCustom = true
        }))
        .tint(progress.theme.primaryButton)
        .frame(minHeight: 44)
        .disabled(glyph && config[key] == true && config[otherGlyph] != true)
    }

    private func save() {
        progress.write(config, for: "alef.displayConfig.v1")
        dismiss()
    }
}

private struct StudyBackupView: View {
    @Environment(StudyProgress.self) private var progress
    @State private var importing = false
    @State private var exporting = false
    @State private var undoConfirmation = false
    @State private var backup: StudyBackupDocument?
    @State private var preview: BackupPreview?
    @State private var restoreMode: StudyProgress.BackupRestoreMode = .keepCurrent
    @State private var message: String?
    @State private var status: BackupStatus?
    @State private var showsBackupText = false
    @State private var backupText = ""

    private struct BackupPreview: Identifiable {
        let id = UUID()
        let entries: [String: Data]
        let exportedAt: Date?
    }

    private enum BackupStatus {
        case copied
        case unchanged
        case restored
        case undone
    }

    var body: some View {
        StudyPage {
            StudyFolderSyncSection()
            if let reminder = progress.backupReminderMessage() {
                StudyNotice(title: "建议保存新备份", symbol: "exclamationmark.shield", note: reminder, reminder: true)
            } else if let lastDate = progress.lastBackupDate {
                StudyNotice(title: studyL10n("最近备份 · %@", lastDate.formatted(.dateTime.month().day().hour().minute().locale(progress.appLanguage.locale))),
                            symbol: "checkmark.shield")
            }
            StudySectionTitle("手动备份与导出")
            backupAction("导出 JSON", note: "保存学习记录与偏好到文件", symbol: "square.and.arrow.up", action: export)
            if status == .copied { StudyNotice(title: "已复制备份", symbol: "checkmark.circle") }
            StudySectionTitle("恢复学习数据")
            backupAction("从文件恢复", note: "选择一个 Alef JSON 备份", symbol: "square.and.arrow.down") { importing = true }
            Menu {
                Button("复制备份", systemImage: "doc.on.doc", action: copyBackup)
                Button(LocalizedStringKey(showsBackupText ? "收起文本输入" : "粘贴备份文本"), systemImage: "doc.text") {
                    showsBackupText.toggle()
                }
            } label: {
                Label("更多备份操作", systemImage: "ellipsis")
            }
            .buttonStyle(StudyButtonStyle())
            if showsBackupText {
                StudyCard {
                    StudySectionTitle("JSON 备份文本")
                    TextEditor(text: $backupText)
                        .font(.system(.footnote, design: .monospaced))
                        .frame(minHeight: 142)
                        .autocorrectionDisabled()
                        .textInputAutocapitalization(.never)
                        .accessibilityLabel("Alef JSON 备份文本")
                    PasteButton(payloadType: String.self) { values in
                        if let text = values.first { backupText = text }
                    }
                    Button("预览备份", systemImage: "doc.text.magnifyingglass") {
                        prepareBackup(Data(backupText.utf8))
                    }
                    .buttonStyle(StudyButtonStyle(prominent: true))
                    .disabled(backupText.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
                }
            }
            if status == .unchanged { StudyNotice(title: "备份没有可恢复的新内容", symbol: "info.circle") }
            if status == .restored { StudyNotice(title: "已恢复学习数据", symbol: "checkmark.circle") }
            if status == .undone { StudyNotice(title: "已撤销上次恢复", symbol: "arrow.uturn.backward") }
            if progress.restorePoint?.applied != nil {
                backupAction("撤销上次导入", note: "恢复到导入前的数据", symbol: "arrow.uturn.backward") {
                    undoConfirmation = true
                }
            }
        }
        .studyDetail("数据备份与恢复")
        .fileImporter(isPresented: $importing, allowedContentTypes: [.json], onCompletion: prepareImport)
        .fileExporter(isPresented: $exporting, document: backup, contentType: .json, defaultFilename: "alef-backup") { outcome in
            switch outcome {
            case .success:
                progress.markBackupExported()
            case let .failure(error):
                message = error.localizedDescription
            }
        }
        .sheet(item: $preview) { pending in
            NavigationStack { restorePreview(pending) }
                .presentationDragIndicator(.visible)
        }
        .confirmationDialog("撤销上次导入？", isPresented: $undoConfirmation, titleVisibility: .visible) {
            Button("撤销导入", role: .destructive) {
                if progress.undoBackup() {
                    status = .undone
                } else {
                    message = "无法安全撤销。导入后的记录已变化，或该恢复来自旧版本。当前数据已保留。"
                }
            }
        }
        .alert("Alef 备份", isPresented: Binding(get: { message != nil }, set: { if !$0 { message = nil } })) {
            Button("好", role: .cancel) {}
        } message: {
            Text(message ?? "")
        }
    }

    private func backupAction(_ title: String, note: String, symbol: String, action: @escaping () -> Void) -> some View {
        Button(action: action) {
            StudyCard(padding: 8) {
                StudyRow(title: title, symbol: symbol, subtitle: note)
            }
        }
        .buttonStyle(.plain)
    }

    private func restorePreview(_ pending: BackupPreview) -> some View {
        let changes = progress.backupChanges(pending.entries, mode: restoreMode)
        let restored = progress.backupRestoreEntries(pending.entries, mode: restoreMode)
        return StudyPage {
            StudyCard {
                if let exportedAt = pending.exportedAt {
                    Text("备份时间 · \(exportedAt.formatted(date: .abbreviated, time: .shortened))")
                }
                Picker("恢复方式", selection: $restoreMode) {
                    Text("保留本机，只补缺失").tag(StudyProgress.BackupRestoreMode.keepCurrent)
                    Text("恢复到备份时点").tag(StudyProgress.BackupRestoreMode.restoreSnapshot)
                }
                .pickerStyle(.inline)
                .labelsHidden()
            }
            if restoreMode == .restoreSnapshot {
                StudyNotice(title: "学习数据将回到备份时点", symbol: "exclamationmark.triangle",
                            note: "备份较旧或字段缺失时，下方列出的记录可能回退或移除。")
            }
            StudySectionTitle(changes.isEmpty ? studyL10n("当前方式没有可恢复的内容") : studyL10n("将更新 %lld 项数据", changes.count))
            if !changes.isEmpty {
                StudyCard {
                    ForEach(changes, id: \.self) { key in
                        StudyRow(title: backupLabel(key), symbol: backupSymbol(key),
                                 value: backupChangeLabel(key, restored: restored[key]), chevron: false)
                    }
                }
            }
        }
        .studyDetail("确认恢复内容")
        .toolbar {
            ToolbarItem(placement: .cancellationAction) {
                Button("取消") { preview = nil }
            }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            StudyActionBar {
                VStack(spacing: 6) {
                    Button {
                        progress.applyBackup(pending.entries, mode: restoreMode)
                        preview = nil
                        backupText = ""
                        showsBackupText = false
                        status = .restored
                    } label: {
                        Label(LocalizedStringKey(restoreMode == .restoreSnapshot ? "确认恢复到备份时点" : "确认补充数据"),
                              systemImage: "square.and.arrow.down").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle(prominent: true))
                    .disabled(changes.isEmpty)
                    Button {
                        preview = nil
                    } label: {
                        Text("取消，保留当前数据").frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle())
                }
            }
        }
    }

    private func backupChangeLabel(_ key: String, restored: Data?) -> String? {
        if let change = progress.backupRecordChanges(key, restored: restored) {
            return [(change.added, studyL10n("新增")), (change.replaced, studyL10n("覆盖")), (change.removed, studyL10n("移除"))]
                .filter { $0.0 > 0 }.map { "\($0.1) \($0.0)" }.joined(separator: " · ")
        }
        return restored == nil ? studyL10n("将移除") : backupCount(key, data: restored)
    }

    private func backupSymbol(_ key: String) -> String {
        switch key {
        case "alef.mastery.v1": "book"
        case "alef.wordMastery.v1": "square.stack.3d.up"
        case "alef.wordSrs.v1", StudyProgress.letterScheduleKey: "calendar"
        case StudyReviewBatch.storageKey: "calendar.badge.clock"
        case StudyWordMistake.storageKey: "arrow.counterclockwise"
        case StudyAchievement.storageKey: "trophy"
        case StudyProgress.bestAnswerComboKey: "bolt.fill"
        case ReminderPreferences.storageKey: "bell.badge"
        case StudyProgress.lastBackupAtKey: "clock"
        case "alef.favoriteWords.v1", "alef.native.phraseFavorites.v1": "bookmark"
        case "alef.studyStats.v1": "chart.bar.xaxis"
        case StudyProgress.courseEvaluationsKey, StudyProgress.unlockedCourseStagesKey, StudyProgress.activeCourseStageKey:
            "graduationcap"
        case StudyProgress.pinnedWordPacksKey, StudyProgress.dailyVocabularyPackKey:
            "pin"
        case StudyProgress.userProfileKey:
            "person.crop.circle"
        default: "gearshape"
        }
    }

    private func backupCount(_ key: String, data: Data?) -> String? {
        guard let data, let value = try? JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed) else { return nil }
        switch key {
        case "alef.mastery.v1", "alef.wordMastery.v1", "alef.wordSrs.v1", StudyProgress.letterScheduleKey,
             "alef.studyStats.v1", "alef.displayConfig.v1", StudyProgress.courseEvaluationsKey:
            return (value as? [String: Any]).map { studyL10n("%lld 项", $0.count) }
        case "alef.favoriteWords.v1", "alef.native.phraseFavorites.v1", StudyAchievement.storageKey,
             StudyProgress.unlockedCourseStagesKey, StudyProgress.pinnedWordPacksKey:
            return (value as? [String]).map { studyL10n("%lld 项", $0.count) }
        case StudyWordMistake.storageKey:
            return (value as? [[String: Any]]).map { studyL10n("%lld 项", $0.count) }
        case StudyProgress.bestAnswerComboKey:
            return (value as? Int).map { studyL10n("%lld 连击", $0) }
        default:
            return nil
        }
    }

    private func prepareImport(_ outcome: Result<URL, Error>) {
        do {
            let url = try outcome.get()
            let accessed = url.startAccessingSecurityScopedResource()
            defer { if accessed { url.stopAccessingSecurityScopedResource() } }
            prepareBackup(try Data(contentsOf: url))
        } catch {
            message = error.localizedDescription
        }
    }

    private func prepareBackup(_ data: Data) {
        preview = nil
        status = nil
        do {
            let entries = try progress.previewBackup(data)
            guard !progress.backupChanges(entries).isEmpty
                    || !progress.backupChanges(entries, mode: .restoreSnapshot).isEmpty else {
                status = .unchanged
                return
            }
            restoreMode = .keepCurrent
            preview = BackupPreview(entries: entries, exportedAt: progress.backupExportDate(data))
        } catch {
            message = error.localizedDescription
        }
    }

    private func copyBackup() {
        status = nil
        do {
            UIPasteboard.general.string = String(decoding: try progress.exportBackup(), as: UTF8.self)
            progress.markBackupExported()
            status = .copied
        } catch {
            message = error.localizedDescription
        }
    }

    private func backupLabel(_ key: String) -> String {
        switch key {
        case "alef.mastery.v1": "字母掌握度"
        case "alef.wordMastery.v1": "单词掌握度"
        case "alef.wordSrs.v1": "单词复习排期"
        case StudyProgress.letterScheduleKey: "字母复习排期"
        case ReminderPreferences.storageKey: "学习提醒"
        case DailyVocabularyPlan.storageKey: "今日记词进度"
        case StudyReviewBatch.storageKey: "本组复习进度"
        case StudyWordMistake.storageKey: "错题本"
        case StudyAchievement.storageKey: "学习成就"
        case StudyProgress.bestAnswerComboKey: "最高答题连击"
        case "alef.favoriteWords.v1": "收藏单词"
        case "alef.native.phraseFavorites.v1": "收藏短语"
        case "alef.native.feedback.v1": "答题与翻卡音效"
        case "alef.native.haptics.v1": "触感反馈"
        case StudyProgress.lastBackupAtKey: "上次备份时间"
        case "alef.native.recordings.v1": "离线录音偏好"
        case "alef.studyStats.v1": "学习统计"
        case "alef.theme.v1": "主题"
        case "alef.native.appearance.v1": "iOS 外观模式"
        case "alef.dayTheme.v1": "日间主题"
        case "alef.order.v1": "阅读方向"
        case "alef.speechRate.v1": "朗读速度"
        case "alef.activeView.v1": "上次打开的页面"
        case "alef.selectedLetterId.v1": "上次查看的字母"
        case "alef.displayConfig.v1": "字母表显示选项"
        case "alef.rulesTab.v1": "规则页选项"
        case "alef.gridState.v1": "旧版字母表选项"
        case "alef.wordsState.v1": "词表选项"
        case "alef.flashcardState.v1": "闪卡选项"
        case StudyProgress.courseEvaluationsKey: "课程学习进度"
        case StudyProgress.unlockedCourseStagesKey: "已解锁课程阶段"
        case StudyProgress.activeCourseStageKey: "当前课程阶段"
        case StudyProgress.pinnedWordPacksKey: "置顶学习包"
        case StudyProgress.dailyVocabularyPackKey: "今日记词词包"
        case StudyProgress.userProfileKey: "个人资料"
        default: key
        }
    }

    private func export() {
        do {
            backup = StudyBackupDocument(data: try progress.exportBackup())
            exporting = true
        } catch {
            message = error.localizedDescription
        }
    }
}

private struct StudyFolderSyncSection: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyFolderSyncManager.self) private var folderSync
    @State private var pickingFolder = false
    @State private var disconnecting = false
    @State private var pickerError: String?

    var body: some View {
        VStack(alignment: .leading, spacing: 10) {
            StudySectionTitle("iCloud Drive 文件夹自动同步")
            if folderSync.isConfigured {
                configuredCard
            } else {
                unconfiguredCard
            }
            if let pickerError {
                StudyNotice(title: "无法读取所选文件夹", symbol: "exclamationmark.triangle",
                            note: pickerError, reminder: true)
            }
        }
        .fileImporter(isPresented: $pickingFolder, allowedContentTypes: [.folder]) { outcome in
            switch outcome {
            case let .success(url):
                pickerError = nil
                Task { await folderSync.configureFolder(url: url, progress: progress) }
            case let .failure(error):
                pickerError = error.localizedDescription
            }
        }
        .confirmationDialog("断开文件夹同步？", isPresented: $disconnecting, titleVisibility: .visible) {
            Button("断开同步", role: .destructive) { folderSync.disconnect() }
        } message: {
            Text("仅移除同步关联，不会删除文件夹中已保存的 \(StudyFolderSyncManager.syncFileName)。")
        }
    }

    private var unconfiguredCard: some View {
        StudyCard(highlighted: true) {
            StudyRow(title: "免付费账号自动云同步", symbol: "icloud",
                     subtitle: studyL10n("授权「iCloud Drive」中你自建的文件夹后，会自动把 %@ 同步到云端。", StudyFolderSyncManager.syncFileName),
                     chevron: false)
            StudyNotice(title: "请勿选在「我的 iPhone → Alef」目录中", symbol: "info.circle",
                        note: "请选在 iCloud Drive 下自建文件夹（如 iCloud Drive/Alef），卸载或重装后重新选该文件夹即可自动恢复。")
            Button {
                pickingFolder = true
            } label: {
                Label("选择 iCloud Drive 文件夹", systemImage: "folder.badge.plus").frame(maxWidth: .infinity)
            }
            .buttonStyle(StudyButtonStyle(prominent: true))
        }
    }

    private var configuredCard: some View {
        StudyCard(highlighted: true) {
            HStack(spacing: 10) {
                Image(systemName: statusSymbol)
                    .font(.title3)
                    .foregroundStyle(isFailed ? progress.theme.error : progress.theme.accent)
                    .accessibilityHidden(true)
                VStack(alignment: .leading, spacing: 3) {
                    Text(folderSync.folderName ?? studyL10n("同步文件夹"))
                        .font(.headline)
                        .foregroundStyle(progress.theme.ink)
                    Text(statusText)
                        .font(.caption)
                        .foregroundStyle(isFailed ? progress.theme.error : progress.theme.mutedInk)
                    if let summary = folderSync.lastSummary, !isFailed {
                        Text(summary)
                            .font(.caption)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                }
                Spacer(minLength: 0)
                if folderSync.state == .syncing {
                    ProgressView()
                }
            }

            HStack(spacing: 6) {
                Button {
                    Task { await folderSync.sync(progress: progress, force: true) }
                } label: {
                    Label("立即同步", systemImage: "arrow.triangle.2.circlepath").frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
                .disabled(folderSync.state == .syncing)

                Button {
                    pickingFolder = true
                } label: {
                    Text("更换文件夹")
                }
                .buttonStyle(StudyButtonStyle())
            }

            Button(role: .destructive) {
                disconnecting = true
            } label: {
                Label("断开同步", systemImage: "xmark.circle")
                    .font(.subheadline.weight(.medium))
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(StudyButtonStyle())
        }
    }

    private var isFailed: Bool {
        if case .failed = folderSync.state { return true }
        return false
    }

    private var statusSymbol: String {
        switch folderSync.state {
        case .failed: "exclamationmark.icloud"
        case .syncing: "icloud.and.arrow.up"
        default: "checkmark.icloud"
        }
    }

    private var statusText: String {
        switch folderSync.state {
        case .unconfigured:
            return studyL10n("未配置")
        case .idle:
            return studyL10n("已连接 · 等待首次同步")
        case .syncing:
            return studyL10n("正在同步 %@…", StudyFolderSyncManager.syncFileName)
        case let .synced(date):
            return studyL10n("上次同步 · %@", date.formatted(.dateTime.month().day().hour().minute().locale(progress.appLanguage.locale)))
        case let .failed(message):
            return message
        }
    }
}

private struct StudyBackupDocument: FileDocument {
    static let readableContentTypes: [UTType] = [.json]
    let data: Data

    init(data: Data) { self.data = data }

    init(configuration: ReadConfiguration) throws {
        guard let data = configuration.file.regularFileContents else { throw CocoaError(.fileReadCorruptFile) }
        self.data = data
    }

    func fileWrapper(configuration: WriteConfiguration) throws -> FileWrapper {
        FileWrapper(regularFileWithContents: data)
    }
}

private struct StudyAISettingsView: View {
    private struct ConfigurationTest: Equatable {
        let id = UUID()
        let provider: StudyAIProvider
        let model: StudyOpenRouterModel
        let gateway: String
    }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyLocalASRManager.self) private var localASR
    @AppStorage(StudyLocalASRSettings.enabledKey) private var localASREnabled = false
    @AppStorage(StudyAIKeychain.enabledKey) private var enabled = false
    @AppStorage(StudyAIKeychain.providerKey) private var provider = StudyAIProvider.openAI
    @AppStorage(StudyOpenRouterModel.preferenceKey) private var openRouterModel = StudyOpenRouterModel.whisper
    @AppStorage(StudyAIKeychain.gatewayKey) private var gateway = ""
    @AppStorage(StudyAIKeychain.revisionKey) private var revision = 0
    @State private var gatewayDraft = ""
    @State private var draft = ""
    @State private var hasKey = false
    @State private var message: String?
    @State private var configurationTest: ConfigurationTest?
    @State private var testResult: (message: String, success: Bool)?
    @State private var localTestID: UUID?
    @State private var localTestResult: (message: String, success: Bool)?
    @State private var showsDeleteLocalModelAlert = false

    var body: some View {
        StudyPage {
            localASRCard
            if !StudyDistribution.isAppStore {
                StudyCard {
                    Toggle("启用云端 AI 识别", isOn: $enabled)
                    Text("录完后手动选择云端服务才会发送本次录音。网络和用量费用由所选服务决定。")
                        .font(.footnote)
                        .foregroundStyle(progress.theme.mutedInk)
                }
                if enabled {
                    StudyCard {
                        Picker("配置服务", selection: $provider) {
                            ForEach(StudyAIProvider.allCases) { service in
                                Text(service.title).tag(service)
                            }
                        }
                        if provider == .openRouter {
                            Picker("转写模型", selection: $openRouterModel) {
                                ForEach(StudyOpenRouterModel.allCases) { model in
                                    Text(model.title).tag(model)
                                }
                            }
                            Text("切换模型会立即生效，继续使用同一把 OpenRouter API 密钥。")
                                .font(.footnote)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        if provider == .aliyun {
                            aliyunKeyInstructions
                            TextField("HTTPS 测试网关完整地址", text: $gatewayDraft)
                                .keyboardType(.URL)
                                .textInputAutocapitalization(.never)
                                .autocorrectionDisabled()
                        }
                        if hasKey {
                            Label("密钥已保存在本机钥匙串", systemImage: "lock.fill")
                                .foregroundStyle(progress.theme.success)
                        }
                        SecureField(LocalizedStringKey(hasKey ? "输入新密钥以替换" : (provider == .aliyun ? "粘贴网关测试密钥" : "粘贴 API 密钥")), text: $draft)
                            .textInputAutocapitalization(.never)
                            .autocorrectionDisabled()
                            .privacySensitive()
                        Button("保存配置") { saveConfiguration() }
                            .buttonStyle(StudyButtonStyle(prominent: true))
                            .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty &&
                                      !(provider == .aliyun && hasKey && gatewayDraft != gateway))
                        if hasKey {
                            Button("测试已保存的配置", systemImage: "waveform") {
                                testResult = nil
                                configurationTest = ConfigurationTest(provider: provider, model: openRouterModel, gateway: gateway)
                            }
                            .buttonStyle(StudyButtonStyle())
                            .disabled(configurationTest != nil)
                            Text("测试会向所选服务发送内置的「שלום」示例音频，可能产生用量。")
                                .font(.footnote)
                                .foregroundStyle(progress.theme.mutedInk)
                            if configurationTest != nil {
                                ProgressView("正在测试识别服务…")
                            } else if let testResult {
                                Text(testResult.message)
                                    .font(.footnote)
                                    .foregroundStyle(testResult.success ? progress.theme.success : progress.theme.error)
                            }
                            Button("移除密钥", role: .destructive) { removeKey() }
                        }
                        Text("各服务单独保存密钥，不随 iCloud 同步或学习备份迁移。")
                            .font(.footnote)
                            .foregroundStyle(progress.theme.mutedInk)
                        if let message {
                            Text(message).font(.footnote).foregroundStyle(progress.theme.error)
                        }
                    }
                }
            }
        }
        .studyDetail(StudyDistribution.isAppStore ? "本地语音识别" : "AI 与语音识别")
        .task(id: configurationTest) {
            if let configurationTest { await runConfigurationTest(configurationTest) }
        }
        .task(id: localTestID) {
            if let localTestID { await runLocalASRTest(id: localTestID) }
        }
        .alert("删除本地识别模型？", isPresented: $showsDeleteLocalModelAlert) {
            Button("删除模型", role: .destructive) {
                localTestID = nil
                localTestResult = nil
                Task { await localASR.removeModel() }
            }
            Button("取消", role: .cancel) {}
        } message: {
            Text("删除后将释放约 \(localASR.model.formattedSize) 存储空间，之后可随时重新下载。")
        }
        .onChange(of: enabled) { _, isOn in
            if !isOn {
                clearConfigurationTest()
                draft = ""
                message = nil
            }
        }
        .onChange(of: openRouterModel) { _, _ in clearConfigurationTest() }
        .onDisappear {
            clearConfigurationTest()
            localTestID = nil
        }
        .onChange(of: provider, initial: true) { _, _ in
            guard !StudyDistribution.isAppStore else { return }
            clearConfigurationTest()
            draft = ""
            gatewayDraft = gateway
            message = nil
            do { hasKey = try StudyAIKeychain.read(for: provider) != nil }
            catch {
                hasKey = false
                message = error.localizedDescription
            }
        }
    }

    private var localASRCard: some View {
        StudyCard {
            Label("本地离线识别（Ivrit）", systemImage: "lock.shield")
                .font(.subheadline.weight(.semibold))
                .foregroundStyle(progress.theme.accent)
            Toggle("启用本地离线识别", isOn: $localASREnabled)
            Text("使用 \(localASR.model.title)（约 \(localASR.model.formattedSize)）在设备本地完成希伯来语转写。录音全程不离开设备，无隐私泄露与 API 费用风险。")
                .font(.footnote)
                .foregroundStyle(progress.theme.mutedInk)
            switch localASR.state {
            case .notDownloaded:
                Button("下载本地识别模型（\(localASR.model.formattedSize)）", systemImage: "arrow.down.circle") {
                    localTestResult = nil
                    localASR.startDownload()
                }
                .buttonStyle(StudyButtonStyle(prominent: localASREnabled))
            case .downloading(let fraction, let written, let total):
                VStack(alignment: .leading, spacing: 6) {
                    ProgressView(value: fraction)
                    HStack {
                        Text("正在下载 \(Int(fraction * 100))%（\(ByteCountFormatter.string(fromByteCount: written, countStyle: .file)) / \(ByteCountFormatter.string(fromByteCount: total, countStyle: .file))）")
                            .font(.footnote)
                            .monospacedDigit()
                            .foregroundStyle(progress.theme.mutedInk)
                        Spacer(minLength: 4)
                    }
                    Button("取消下载", role: .destructive) {
                        localASR.cancelDownload()
                    }
                    .buttonStyle(StudyButtonStyle())
                }
            case .verifying:
                ProgressView("正在校验模型完整性（SHA-256）…")
                    .font(.footnote)
            case .installed(let bytes):
                Label("本地模型已就绪（\(ByteCountFormatter.string(fromByteCount: bytes, countStyle: .file)) · 离线可用）",
                      systemImage: "checkmark.circle.fill")
                    .font(.footnote.weight(.semibold))
                    .foregroundStyle(progress.theme.success)
                Button("测试本地识别", systemImage: "waveform") {
                    localTestResult = nil
                    localTestID = UUID()
                }
                .buttonStyle(StudyButtonStyle())
                .disabled(localTestID != nil)
                Text("离线测试使用内置「שלום」示例音频，完全在设备上运行，不消耗流量。")
                    .font(.footnote)
                    .foregroundStyle(progress.theme.mutedInk)
                if localTestID != nil {
                    ProgressView("正在本地加载模型并识别…")
                } else if let localTestResult {
                    Text(localTestResult.message)
                        .font(.footnote)
                        .foregroundStyle(localTestResult.success ? progress.theme.success : progress.theme.error)
                }
                Button("删除本地模型", role: .destructive) {
                    showsDeleteLocalModelAlert = true
                }
                .disabled(localTestID != nil)
            }
            if let error = localASR.errorMessage {
                Text(error)
                    .font(.footnote)
                    .foregroundStyle(progress.theme.error)
            }
            Text("模型文件不随 iCloud 备份。识别时临时占用约 0.8–1.2 GB 内存，闲置后自动释放；4 GB 内存旧机型建议关闭大型后台应用后使用。")
                .font(.caption2)
                .foregroundStyle(progress.theme.mutedInk)
        }
    }

    private func runLocalASRTest(id: UUID) async {
        let sampleURL = FileManager.default.temporaryDirectory.appendingPathComponent("alef-local-asr-\(id).m4a")
        defer { try? FileManager.default.removeItem(at: sampleURL) }
        let outcome: (String, Bool)
        do {
            guard let asset = NSDataAsset(name: "AIConfigurationSample") else {
                throw StudyLocalASRError.invalidAudio
            }
            try asset.data.write(to: sampleURL, options: .atomic)
            let transcript = try await localASR.transcribe(recording: sampleURL, expected: "שָׁלוֹם")
            outcome = (studyL10n("本地识别成功 · 结果：%@", transcript.text), true)
        } catch {
            outcome = (error.localizedDescription, false)
        }
        guard !Task.isCancelled, localTestID == id else { return }
        localTestResult = outcome
        localTestID = nil
    }

    private func clearConfigurationTest() {
        configurationTest = nil
        testResult = nil
    }

    private func runConfigurationTest(_ test: ConfigurationTest) async {
        let sampleURL = FileManager.default.temporaryDirectory.appendingPathComponent("alef-ai-\(test.id).m4a")
        defer { try? FileManager.default.removeItem(at: sampleURL) }
        let result: (String, Bool)
        do {
            guard let asset = NSDataAsset(name: "AIConfigurationSample") else {
                throw StudyAIError.invalidRecording
            }
            try asset.data.write(to: sampleURL, options: .atomic)
            let transcript = try await StudyAITranscription.analyze(
                recording: sampleURL, expected: "שָׁלוֹם", provider: test.provider,
                openRouterModel: test.model, gateway: test.gateway
            )
            result = (studyL10n("连接成功 · 识别结果：%@", transcript.text), true)
        } catch {
            result = ((error as? StudyAIError ?? .requestFailed).localizedDescription, false)
        }
        guard !Task.isCancelled, configurationTest == test else { return }
        testResult = result
        configurationTest = nil
    }

    private var aliyunKeyInstructions: some View {
        DisclosureGroup("如何获取阿里云密钥？") {
            VStack(alignment: .leading, spacing: 8) {
                Text("网关测试密钥由网关管理员生成。自己部署时，可运行 openssl rand -hex 24，把同一个值写入服务端 ALEF_GATEWAY_KEY，再粘贴到下方。已有网关时，向管理员获取 HTTPS 地址和测试密钥。")
                Text("项目 AppKey 在阿里云智能语音交互控制台的「全部项目」获取。创建录音文件识别项目，选择「通用-希伯来语（16 kHz）」，将 AppKey 填入服务端 ALEF_NLS_APP_KEY。阿里云 RAM AccessKey 也只配置在服务端。")
                Link("打开阿里云智能语音交互控制台", destination: URL(string: "https://nls-portal.console.aliyun.com/")!)
                Link("查看阿里云模型配置说明", destination: URL(string: "https://help.aliyun.com/zh/isi/user-guide/api-reference-2")!)
            }
            .font(.footnote)
            .foregroundStyle(progress.theme.mutedInk)
            .padding(.top, 8)
        }
    }

    private func saveConfiguration() {
        do {
            if provider == .aliyun { _ = try provider.endpoint(gateway: gatewayDraft) }
            if !draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty {
                try StudyAIKeychain.save(draft, for: provider)
                hasKey = true
            }
            if provider == .aliyun { gateway = gatewayDraft }
            clearConfigurationTest()
            revision += 1
            draft = ""
            message = nil
        } catch {
            message = error.localizedDescription
        }
    }

    private func removeKey() {
        do {
            try StudyAIKeychain.remove(for: provider)
            hasKey = false
            clearConfigurationTest()
            revision += 1
            draft = ""
            message = nil
        } catch {
            message = error.localizedDescription
        }
    }
}

private struct StudyAvatarEditorSheet: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(\.dismiss) private var dismiss
    @State private var pickedPhoto: PhotosPickerItem?
    @State private var nicknameDraft = ""
    @State private var photoError: String?

    var body: some View {
        let profile = progress.userProfile
        StudyPage {
            StudyCard(padding: 16) {
                HStack(spacing: 28) {
                    VStack(spacing: 6) {
                        StudyAvatarView(profile: profile, size: 72)
                        Text("个人主页")
                            .font(.caption2)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    VStack(spacing: 6) {
                        StudyAvatarView(profile: profile, size: 38, showBorder: false)
                            .padding(2)
                            .background(progress.theme.cardSurface, in: Circle())
                            .overlay {
                                Circle().strokeBorder(progress.theme.outline.opacity(0.85), lineWidth: 1)
                            }
                        Text("顶部圆钮预览")
                            .font(.caption2)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                }
                .frame(maxWidth: .infinity)
                .padding(.vertical, 6)
            }

            StudyCard(padding: 14, spacing: 10) {
                Text("自定义照片头像")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                HStack(spacing: 8) {
                    PhotosPicker(selection: $pickedPhoto, matching: .images, photoLibrary: .shared()) {
                        Label("从相册选择图片", systemImage: "photo.on.rectangle.angled")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(.white)
                            .frame(maxWidth: .infinity, minHeight: 42)
                            .background(progress.theme.primaryButton, in: Capsule())
                    }
                    .buttonStyle(.plain)

                    if profile.usesCustomPhoto {
                        Button {
                            StudyUserAvatarStore.removeImage()
                            var updated = progress.userProfile
                            updated.usesCustomPhoto = false
                            updated.photoRevision += 1
                            progress.userProfile = updated
                            photoError = nil
                        } label: {
                            Text("移除照片")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.error)
                                .padding(.horizontal, 12)
                                .frame(minHeight: 42)
                                .background(progress.theme.insetSurface, in: Capsule())
                        }
                        .buttonStyle(.plain)
                    }
                }
                if let photoError {
                    Text(photoError)
                        .font(.caption)
                        .foregroundStyle(progress.theme.error)
                }
            }

            StudyCard(padding: 14, spacing: 8) {
                Text("用户昵称")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                TextField("输入你的昵称", text: $nicknameDraft)
                    .textFieldStyle(.plain)
                    .padding(.horizontal, 12)
                    .frame(minHeight: 42)
                    .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    .onChange(of: nicknameDraft) { _, value in
                        let trimmed = String(value.prefix(24))
                        var updated = progress.userProfile
                        updated.nickname = trimmed.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty
                            ? "Alef 学习者"
                            : trimmed
                        progress.userProfile = updated
                    }
            }

            StudyCard(padding: 14, spacing: 12) {
                Text("精选字母与图案徽章")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 8), count: 6), spacing: 8) {
                    ForEach(StudyUserProfile.presetIcons, id: \.self) { icon in
                        let active = !profile.usesCustomPhoto && profile.avatarIcon == icon
                        let isHebrew = icon.unicodeScalars.contains { (0x0590...0x05FF).contains($0.value) }
                        Button {
                            var updated = progress.userProfile
                            updated.usesCustomPhoto = false
                            updated.avatarIcon = icon
                            progress.userProfile = updated
                        } label: {
                            Text(icon)
                                .font(.system(size: 20, weight: .bold, design: isHebrew ? .serif : .rounded))
                                .foregroundStyle(active ? Color.white : progress.theme.ink)
                                .frame(maxWidth: .infinity, minHeight: 44)
                                .background(active ? progress.theme.primaryButton : progress.theme.insetSurface,
                                            in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                        }
                        .buttonStyle(.plain)
                    }
                }

                Divider()

                Text("徽章底色渐变")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                LazyVGrid(columns: Array(repeating: GridItem(.flexible(), spacing: 10), count: 6), spacing: 10) {
                    ForEach(StudyAvatarPalette.allCases) { palette in
                        let active = !profile.usesCustomPhoto && profile.avatarGradientID == palette.rawValue
                        Button {
                            var updated = progress.userProfile
                            updated.usesCustomPhoto = false
                            updated.avatarGradientID = palette.rawValue
                            progress.userProfile = updated
                        } label: {
                            Circle()
                                .fill(LinearGradient(colors: palette.colors, startPoint: .topLeading, endPoint: .bottomTrailing))
                                .frame(width: 40, height: 40)
                                .overlay {
                                    if active {
                                        Circle()
                                            .strokeBorder(progress.theme.ink, lineWidth: 2.5)
                                            .padding(-3)
                                    }
                                }
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel(palette.label)
                    }
                }
            }
        }
        .navigationTitle("自定义头像与昵称")
        .navigationBarTitleDisplayMode(.inline)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Button("完成") { dismiss() }
                    .fontWeight(.bold)
            }
        }
        .onAppear {
            nicknameDraft = progress.userProfile.nickname
        }
        .onChange(of: pickedPhoto) { _, item in
            guard let item else { return }
            Task {
                do {
                    if let data = try await item.loadTransferable(type: Data.self),
                       StudyUserAvatarStore.saveImageData(data) {
                        var updated = progress.userProfile
                        updated.usesCustomPhoto = true
                        updated.photoRevision += 1
                        progress.userProfile = updated
                        photoError = nil
                    } else {
                        photoError = studyL10n("无法读取所选图片，请换一张重试。")
                    }
                } catch {
                    photoError = studyL10n("读取图片失败：%@", error.localizedDescription)
                }
                pickedPhoto = nil
            }
        }
    }
}
