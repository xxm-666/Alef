import SwiftUI

private enum CourseRecordingField {
    case coreWords, materialA, materialB, activeVocab, receptiveVocab, recycledVocab
    case dialogue, variantDialogue, thirdDialogue
    case additionalDialogue(Int)
    case challengeOptions, listening, demonstration

    private var name: String {
        switch self {
        case .coreWords: "coreWords"
        case .materialA: "materialA"
        case .materialB: "materialB"
        case .activeVocab: "activeVocab"
        case .receptiveVocab: "receptiveVocab"
        case .recycledVocab: "recycledVocab"
        case .dialogue: "dialogue"
        case .variantDialogue: "variantDialogue"
        case .thirdDialogue: "thirdDialogue"
        case .additionalDialogue(let number): "additionalDialogue\(number)"
        case .challengeOptions: "challengeOptions"
        case .listening: "listening"
        case .demonstration: "demonstration"
        }
    }

    func key(owner: String, index: Int, text: String) -> String {
        "course|\(owner)|\(name)|\(index + 1)|\(text.trimmingCharacters(in: .whitespacesAndNewlines))"
    }
}

private struct CourseStageRoadmap: Identifiable {
    let code: String
    let name: String
    let unitsCount: Int
    let lessonsCount: Int
    let stepGoal: String
    let exitTask: String

    var id: String { code }

    static let all: [CourseStageRoadmap] = [
        .init(code: "Pre-A1", name: "初次开口", unitsCount: 8, lessonsCount: 24,
              stepGoal: "从模仿一个声音，到借助少量提示与人交换一句有用的话",
              exitTask: "向新朋友问好、报名字，听漏时请对方重复，从图文菜单要一种饮品。"),
        .init(code: "A1", name: "我与日常生活", unitsCount: 12, lessonsCount: 49,
              stepGoal: "从记住整句，到替换人物、时间、地点，完成简单问答",
              exitTask: "读懂一条邀约，回复时间地点，到店后听懂简单追问并独立点单。"),
        .init(code: "A2", name: "办好日常小事", unitsCount: 12, lessonsCount: 48,
              stepGoal: "从回答可预测的问题，到应对一次常见变化",
              exitTask: "处理一次改约或售罄变化，听清新安排并发消息确认。"),
        .init(code: "B1", name: "独立解决问题", unitsCount: 10, lessonsCount: 40,
              stepGoal: "从交换信息，到连贯说明经过、理由和下一步",
              exitTask: "处理交通或住宿变动，为同伴说明可行安排并回应追问。"),
        .init(code: "B2", name: "参与讨论", unitsCount: 10, lessonsCount: 40,
              stepGoal: "从说明自己的想法，到比较证据、回应异议",
              exitTask: "比较两种方案，在讨论后写出有依据、有取舍的书面建议。"),
        .init(code: "C1", name: "学习与专业交流", unitsCount: 9, lessonsCount: 36,
              stepGoal: "从参与讨论，到综合多方信息并面向不同对象表达",
              exitTask: "主持一次专题讨论，写决策摘要并面向不同受众作口头说明。"),
        .init(code: "C2", name: "精确而灵活地表达", unitsCount: 9, lessonsCount: 36,
              stepGoal: "从清楚充分地表达，到保留隐含立场、声音和细微差别",
              exitTask: "综合有分歧的材料，接受临场追问，并为两类读者改写。"),
    ]
}

struct StudyCoursePackPreviewView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let pack: StudyWordPack
    let content: StudyContent

    var body: some View {
        let activeCode = progress.activeStageCode(for: pack, in: content.courseCatalog)
        let isUnlocked = progress.isCourseStageUnlocked(activeCode, in: content.courseCatalog)
        let stage = isUnlocked ? content.loadCourseStage(code: activeCode) : nil
        let packSummaries = content.courseSummaries(forPack: pack)
        let packTotal = packSummaries.reduce(0) { $0 + $1.lessonCount }
        let packDone = progress.totalCompletedCourseLessons(in: packSummaries)

        VStack(alignment: .leading, spacing: 14) {
            StudyHeroCard {
                HStack(spacing: 14) {
                    StudyProgressRing(value: Double(packDone), total: Double(max(1, packTotal)))
                    VStack(alignment: .leading, spacing: 4) {
                        Text("\(studyL10n(pack.title)) · \(pack.courseStageCodes.joined(separator: " / "))")
                            .font(.caption.weight(.bold))
                            .foregroundStyle(Color.white.opacity(0.85))
                        Text(stage?.title ?? studyL10n(pack.title))
                            .font(.title3.weight(.bold))
                            .foregroundStyle(Color.white)
                        Text(packTotal > 0 ? studyL10n("本包已学 %lld / %lld 课", packDone, packTotal) : studyL10n("阶段内容即将上线"))
                            .font(.caption)
                            .monospacedDigit()
                            .foregroundStyle(Color.white.opacity(0.86))
                    }
                    Spacer(minLength: 0)
                }

                Text(stage?.subtitle ?? studyL10n(pack.subtitle))
                    .font(.caption)
                    .foregroundStyle(Color.white.opacity(0.9))
                    .fixedSize(horizontal: false, vertical: true)

                HStack(spacing: 10) {
                    NavigationLink {
                        StudyCourseHomeView(pack: pack, content: content)
                    } label: {
                        Label(LocalizedStringKey(isUnlocked ? "进入课程空间" : "查看解锁与考核"), systemImage: isUnlocked ? "map.fill" : "lock.open.fill")
                            .font(.subheadline.weight(.semibold))
                            .foregroundStyle(progress.theme.accent)
                            .frame(maxWidth: .infinity, minHeight: 42)
                            .background(Color.white, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                    }
                    .buttonStyle(.plain)

                    if let stage, let recommended = progress.nextRecommendedLesson(in: stage) {
                        NavigationLink {
                            StudyCourseLessonView(
                                stage: stage,
                                unit: recommended.unit,
                                lesson: recommended.lesson,
                                content: content
                            )
                        } label: {
                            Label("继续上课", systemImage: "play.fill")
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(Color.white)
                                .frame(maxWidth: .infinity, minHeight: 42)
                                .background(Color.white.opacity(0.22), in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                                .overlay {
                                    RoundedRectangle(cornerRadius: 14, style: .continuous)
                                        .strokeBorder(Color.white.opacity(0.32), lineWidth: 1)
                                }
                        }
                        .buttonStyle(.plain)
                    }
                }
            }

            if let stage {
                StudyCard(padding: 14, spacing: 10) {
                    HStack {
                        Text("\(stage.code) 单元速览")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                        Spacer()
                        NavigationLink {
                            StudyCourseHomeView(pack: pack, content: content)
                        } label: {
                            Text("全部单元 ›")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(progress.theme.accent)
                        }
                        .buttonStyle(.plain)
                    }

                    ForEach(stage.units.prefix(3)) { unit in
                        NavigationLink {
                            StudyCourseUnitView(stage: stage, unit: unit, content: content)
                        } label: {
                            HStack(spacing: 10) {
                                Text(String(format: "%02d", unit.number))
                                    .font(.caption.weight(.bold).monospacedDigit())
                                    .foregroundStyle(progress.theme.accent)
                                    .frame(width: 28, height: 28)
                                    .background(progress.theme.highlightedSurface, in: Circle())
                                VStack(alignment: .leading, spacing: 2) {
                                    Text(unit.title)
                                        .font(.subheadline.weight(.semibold))
                                        .foregroundStyle(progress.theme.ink)
                                    if stage.code != "C2" {
                                        Text(unit.coreWords.map(\.hebrew).joined(separator: " · "))
                                            .font(.caption)
                                            .foregroundStyle(progress.theme.mutedInk)
                                            .lineLimit(1)
                                    }
                                }
                                Spacer(minLength: 0)
                                Image(systemName: "chevron.right")
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(progress.theme.mutedInk)
                            }
                            .padding(10)
                            .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                        }
                        .buttonStyle(.plain)
                    }
                }
            }
        }
        .task(id: activeCode) {
            if let stage {
                courseAudio.enqueueAutomaticDownloads(stage.units.map(\.id))
            }
        }
    }
}

struct StudyCourseHomeView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let pack: StudyWordPack?
    let content: StudyContent
    @State private var selectedCode: String = "Pre-A1"
    @State private var showCapstoneDetails = false
    @State private var examTargetCode: String?

    private var visibleRoadmaps: [CourseStageRoadmap] {
        guard let pack else { return CourseStageRoadmap.all }
        let codes = Set(pack.courseStageCodes)
        return CourseStageRoadmap.all.filter { codes.contains($0.code) }
    }

    private var selectedSummary: StudyCourseSummary? {
        content.courseSummary(forCode: selectedCode)
    }

    private var selectedStage: StudyCourseStage? {
        content.loadCourseStage(code: selectedCode)
    }

    private var selectedRoadmap: CourseStageRoadmap {
        CourseStageRoadmap.all.first { $0.code == selectedCode } ?? visibleRoadmaps.first ?? CourseStageRoadmap.all[0]
    }

    private func prerequisiteSummary(for code: String) -> StudyCourseSummary? {
        guard let idx = StudyProgress.courseStageOrder.firstIndex(of: code), idx > 0 else { return nil }
        return content.courseSummary(forCode: StudyProgress.courseStageOrder[idx - 1])
    }

    private func prerequisiteStage(for code: String) -> StudyCourseStage? {
        guard let summary = prerequisiteSummary(for: code) else { return nil }
        return content.loadCourseStage(code: summary.code)
    }

    var body: some View {
        let isUnlocked = progress.isCourseStageUnlocked(selectedCode, in: content.courseCatalog)
        StudyPage {
            stageSwitcherBar

            if !isUnlocked {
                lockedStageCard(selectedRoadmap, availableSummary: selectedSummary)
            } else if let stage = selectedStage {
                activeStageContent(stage)
            } else {
                upcomingStageCard(selectedRoadmap, isUnlocked: true)
            }
        }
        .studyDetail(pack?.title ?? "现代希伯来语课程", showsTabBar: false)
        .onAppear {
            if let pack {
                selectedCode = progress.activeStageCode(for: pack, in: content.courseCatalog)
            } else {
                let saved = progress.activeCourseStageCode
                selectedCode = progress.isCourseStageUnlocked(saved, in: content.courseCatalog) ? saved : "Pre-A1"
            }
        }
        .task(id: selectedCode) {
            if progress.isCourseStageUnlocked(selectedCode, in: content.courseCatalog),
               let stage = selectedStage {
                courseAudio.enqueueAutomaticDownloads(stage.units.map(\.id))
            }
        }
        .sheet(isPresented: Binding(get: { examTargetCode != nil }, set: { if !$0 { examTargetCode = nil } })) {
            if let target = examTargetCode, let prereq = prerequisiteStage(for: target) {
                NavigationStack {
                    StudyCourseSkipExamView(targetCode: target, prerequisiteStage: prereq) {
                        examTargetCode = nil
                    }
                }
            }
        }
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                StudyAudioDownloadingBadge(packIDs: selectedStage?.units.map(\.id) ?? [])
                if let pack {
                    let pinned = progress.isWordPackPinned(pack.id)
                    StudyPackPinButton(pack: pack, content: content) {
                        Image(systemName: pinned ? "pin.fill" : "pin")
                    }
                    .accessibilityLabel(pinned ? "取消固定到内容库" : "固定到内容库")
                }
            }
        }
    }

    private var stageSwitcherBar: some View {
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(visibleRoadmaps) { item in
                    let isSelected = item.code == selectedCode
                    let isAvailable = content.courseSummary(forCode: item.code) != nil
                    let isUnlocked = progress.isCourseStageUnlocked(item.code, in: content.courseCatalog)
                    Button {
                        selectedCode = item.code
                        if isAvailable && isUnlocked {
                            progress.activeCourseStageCode = item.code
                        }
                        showCapstoneDetails = false
                    } label: {
                        VStack(alignment: .leading, spacing: 2) {
                            HStack(spacing: 4) {
                                if !isUnlocked {
                                    Image(systemName: "lock.fill")
                                        .font(.system(size: 9, weight: .bold))
                                }
                                Text(item.code)
                                    .font(.caption.weight(.bold))
                                if isUnlocked && !isAvailable {
                                    Text("待上线")
                                        .font(.system(size: 9, weight: .semibold))
                                        .padding(.horizontal, 4)
                                        .padding(.vertical, 1)
                                        .background(
                                            isSelected ? Color.white.opacity(0.22) : progress.theme.cardSurface,
                                            in: Capsule()
                                        )
                                }
                            }
                            Text(LocalizedStringKey(item.name))
                                .font(.caption2)
                                .opacity(isSelected ? 0.92 : 0.78)
                        }
                        .foregroundStyle(isSelected ? Color.white : (isUnlocked ? progress.theme.ink : progress.theme.mutedInk))
                        .padding(.horizontal, 12)
                        .padding(.vertical, 8)
                        .background(
                            isSelected ? progress.theme.primaryButton : progress.theme.insetSurface,
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }
        }
    }

    private func lockedStageCard(_ roadmap: CourseStageRoadmap, availableSummary: StudyCourseSummary?) -> some View {
        let idx = StudyProgress.courseStageOrder.firstIndex(of: roadmap.code) ?? 1
        let prevCode = StudyProgress.courseStageOrder[max(0, idx - 1)]
        let prereqSummary = prerequisiteSummary(for: roadmap.code)

        return VStack(alignment: .leading, spacing: 12) {
            StudyCard(highlighted: true, padding: 16, spacing: 10) {
                HStack {
                    Label("CEFR \(roadmap.code) · \(studyL10n(roadmap.name))", systemImage: "lock.fill")
                        .font(.headline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer()
                    Text("未解锁")
                        .font(.caption2.weight(.bold))
                        .foregroundStyle(progress.theme.mutedInk)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(progress.theme.insetSurface, in: Capsule())
                }

                if let prereqSummary {
                    let done = progress.completedLessonCount(for: prereqSummary)
                    let total = prereqSummary.lessonCount
                    Text("完成 \(prevCode) 全部 \(total) 课后自动解锁（当前已完成 \(done)/\(total) 课），或通过跳级考核直接解锁。")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                        .fixedSize(horizontal: false, vertical: true)
                } else {
                    Text("需先完成并解锁 \(prevCode) 阶段后，才可进入 \(roadmap.code) 阶段。")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                        .fixedSize(horizontal: false, vertical: true)
                }

                Text("规划规模：\(roadmap.unitsCount) 单元 · \(roadmap.lessonsCount) 课")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                Text(studyL10n("阶段跃迁：%@", studyL10n(roadmap.stepGoal)))
                    .font(.subheadline)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)
                Text(studyL10n("阶段结业任务：%@", studyL10n(roadmap.exitTask)))
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if prereqSummary != nil {
                Button {
                    examTargetCode = roadmap.code
                } label: {
                    Label("参加 \(prevCode) 跳级考核，解锁 \(roadmap.code)", systemImage: "checkmark.shield.fill")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
            }

            if availableSummary == nil {
                StudyNotice(
                    title: studyL10n("%@ 课程内容即将上线", roadmap.code),
                    symbol: "clock.badge.checkmark",
                    note: studyL10n("通过跳级考核后可提前解锁 %@ 资格，内容上线后立即可学。", roadmap.code)
                )
            }
        }
    }

    private func upcomingStageCard(_ roadmap: CourseStageRoadmap, isUnlocked: Bool) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            StudyCard(highlighted: true, padding: 16, spacing: 10) {
                HStack {
                    Text("CEFR \(roadmap.code) · \(studyL10n(roadmap.name))")
                        .font(.headline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer()
                    Text(LocalizedStringKey(isUnlocked ? "已解锁 · 待上线" : "即将上线"))
                        .font(.caption2.weight(.bold))
                        .foregroundStyle(isUnlocked ? progress.theme.success : progress.theme.reminder)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(isUnlocked ? progress.theme.successSurface : progress.theme.reminderSurface, in: Capsule())
                }
                Text("规划规模：\(roadmap.unitsCount) 单元 · \(roadmap.lessonsCount) 课")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                Text(studyL10n("阶段跃迁：%@", studyL10n(roadmap.stepGoal)))
                    .font(.subheadline)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)
                Text(studyL10n("阶段结业任务：%@", studyL10n(roadmap.exitTask)))
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    @ViewBuilder
    private func activeStageContent(_ stage: StudyCourseStage) -> some View {
        let total = max(1, stage.allLessons.count)
        let completed = progress.completedLessonCount(in: stage)
        let recommended = progress.nextRecommendedLesson(in: stage)

        StudyHeroCard {
            HStack(spacing: 14) {
                StudyProgressRing(value: Double(completed), total: Double(total))
                VStack(alignment: .leading, spacing: 4) {
                    Text("CEFR \(stage.code) · 沉浸课程空间")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(Color.white.opacity(0.84))
                    Text(stage.title)
                        .font(.title2.weight(.bold))
                        .foregroundStyle(Color.white)
                    Text("已完成 \(completed) / \(stage.allLessons.count) 课")
                        .font(.caption.weight(.semibold))
                        .monospacedDigit()
                        .foregroundStyle(Color.white.opacity(0.88))
                }
                Spacer(minLength: 0)
            }

            if !stage.entryRequirement.isEmpty {
                HStack(alignment: .top, spacing: 6) {
                    Image(systemName: "flag.checkered")
                        .font(.caption2.weight(.bold))
                        .foregroundStyle(Color.white.opacity(0.88))
                        .padding(.top, 2)
                    Text("起点要求：\(stage.entryRequirement)")
                        .font(.caption)
                        .foregroundStyle(Color.white.opacity(0.92))
                        .fixedSize(horizontal: false, vertical: true)
                }
            }

            Text(stage.literacyNote)
                .font(.caption)
                .foregroundStyle(Color.white.opacity(0.9))
                .fixedSize(horizontal: false, vertical: true)

            if let recommended {
                NavigationLink {
                    StudyCourseLessonView(
                        stage: stage,
                        unit: recommended.unit,
                        lesson: recommended.lesson,
                        content: content
                    )
                } label: {
                    HStack(spacing: 10) {
                        Image(systemName: "play.circle.fill")
                            .font(.title3)
                        VStack(alignment: .leading, spacing: 2) {
                            Text(studyL10n("下一节 · 单元 %@ 第 %@ 课", String(format: "%02d", recommended.unit.number), String(format: "%02d", recommended.lesson.number)))
                                .font(.caption2.weight(.semibold))
                                .opacity(0.85)
                            Text(recommended.lesson.title)
                                .font(.subheadline.weight(.bold))
                                .lineLimit(1)
                        }
                        Spacer(minLength: 0)
                        Text("上课 ›")
                            .font(.caption.weight(.bold))
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(Color.white, in: Capsule())
                            .foregroundStyle(progress.theme.accent)
                    }
                    .padding(12)
                    .background(Color.white.opacity(0.18), in: RoundedRectangle(cornerRadius: 16, style: .continuous))
                    .overlay {
                        RoundedRectangle(cornerRadius: 16, style: .continuous)
                            .strokeBorder(Color.white.opacity(0.28), lineWidth: 1)
                    }
                }
                .buttonStyle(.plain)
            }
        }

        StudySectionTitle("学习路径（共 \(stage.units.count) 单元 · \(stage.allLessons.count) 课）")

        VStack(spacing: 12) {
            ForEach(stage.units) { unit in
                unitTimelineRow(unit, stage: stage, isCurrent: recommended?.unit.id == unit.id)
            }
        }

        StudySectionTitle("阶段结业实战与意外回应")

        StudyCard(padding: 14, spacing: 10) {
            HStack(alignment: .top, spacing: 10) {
                Image(systemName: "trophy.fill")
                    .font(.title3)
                    .foregroundStyle(progress.theme.reminder)
                    .frame(width: 34, height: 34)
                    .background(progress.theme.reminderSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                VStack(alignment: .leading, spacing: 4) {
                    Text("\(stage.code) 阶段结业交付任务")
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Text(stage.exitTask)
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }

            Button {
                withAnimation(.spring(response: 0.3, dampingFraction: 0.85)) {
                    showCapstoneDetails.toggle()
                }
            } label: {
                HStack {
                    Text(LocalizedStringKey(showCapstoneDetails ? "收起结业演练" : "展开结业演练"))
                        .font(.caption.weight(.semibold))
                    Spacer()
                    Image(systemName: showCapstoneDetails ? "chevron.up" : "chevron.down")
                        .font(.caption.weight(.bold))
                }
                .foregroundStyle(progress.theme.accent)
                .padding(.vertical, 6)
            }
            .buttonStyle(.plain)

            if showCapstoneDetails, let cards = stage.capstonePractice {
                StudyCoursePracticeCards(cards: cards)
            } else if showCapstoneDetails {
                VStack(alignment: .leading, spacing: 10) {
                    ForEach(stage.capstoneCards) { card in
                        VStack(alignment: .leading, spacing: 4) {
                            Text(card.roleTitle)
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Text("目标：\(card.goal)")
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                            Text("核对：\(card.checklist)")
                                .font(.caption2)
                                .foregroundStyle(progress.theme.accent)
                        }
                        .padding(10)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    }

                    if !stage.surprises.isEmpty {
                        Text("熟练后可触发的意外变化")
                            .font(.caption.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                            .padding(.top, 2)
                        ForEach(stage.surprises) { item in
                            VStack(alignment: .leading, spacing: 3) {
                                Text(item.fromLesson)
                                    .font(.caption2.weight(.bold))
                                    .foregroundStyle(progress.theme.reminder)
                                Text(item.twist)
                                    .font(.caption)
                                    .foregroundStyle(progress.theme.ink)
                                Text("可接：\(item.learnerResponses)")
                                    .font(.caption2)
                                    .foregroundStyle(progress.theme.mutedInk)
                            }
                            .padding(10)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                        }
                    }
                }
            }
        }
    }

    private func unitTimelineRow(_ unit: StudyCourseUnit, stage: StudyCourseStage, isCurrent: Bool) -> some View {
        let doneCount = unit.lessons.filter { progress.courseEvaluation(for: $0.id)?.isCompleted == true }.count
        let isDone = !unit.lessons.isEmpty && doneCount == unit.lessons.count

        return HStack(alignment: .top, spacing: 10) {
            VStack(spacing: 4) {
                ZStack {
                    Circle()
                        .fill(isDone ? progress.theme.success : (isCurrent ? progress.theme.accent : progress.theme.insetSurface))
                        .frame(width: 28, height: 28)
                    if isDone {
                        Image(systemName: "checkmark")
                            .font(.caption.weight(.bold))
                            .foregroundStyle(Color.white)
                    } else {
                        Text(String(format: "%02d", unit.number))
                            .font(.caption2.weight(.bold).monospacedDigit())
                            .foregroundStyle(isCurrent ? Color.white : progress.theme.mutedInk)
                    }
                }
                if unit.number < stage.units.count {
                    Rectangle()
                        .fill(progress.theme.outline)
                        .frame(width: 2)
                        .frame(maxHeight: .infinity)
                }
            }

            NavigationLink {
                StudyCourseUnitView(stage: stage, unit: unit, content: content)
            } label: {
                StudyCard(highlighted: isCurrent, padding: 12, spacing: 8) {
                    HStack(alignment: .top) {
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 6) {
                                Text(unit.title)
                                    .font(.subheadline.weight(.bold))
                                    .foregroundStyle(progress.theme.ink)
                                if unit.materialA != nil && unit.materialB != nil {
                                    Text("双材料")
                                        .font(.caption2.weight(.bold))
                                        .foregroundStyle(progress.theme.reminder)
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 2)
                                        .background(progress.theme.reminderSurface, in: Capsule())
                                }
                            }
                            Text(unit.summary)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        Spacer(minLength: 4)
                        Text("\(doneCount)/\(unit.lessons.count)")
                            .font(.caption2.weight(.semibold).monospacedDigit())
                            .foregroundStyle(isDone ? progress.theme.success : progress.theme.mutedInk)
                    }

                    ScrollView(.horizontal, showsIndicators: false) {
                        HStack(spacing: 6) {
                            ForEach(unit.coreWords) { item in
                                HStack(spacing: 4) {
                                    Text(item.hebrew)
                                        .font(.system(size: 13, weight: .semibold, design: .serif))
                                        .environment(\.layoutDirection, .rightToLeft)
                                    Text(item.meaningZh)
                                        .font(.caption2)
                                        .foregroundStyle(progress.theme.mutedInk)
                                }
                                .padding(.horizontal, 8)
                                .padding(.vertical, 4)
                                .background(progress.theme.insetSurface, in: Capsule())
                            }
                        }
                    }
                }
            }
            .buttonStyle(.plain)
        }
    }
}

private struct StudyCoursePracticeCards: View {
    @Environment(StudyProgress.self) private var progress
    let cards: [StudyCoursePracticeCard]

    var body: some View {
        ForEach(Array(cards.enumerated()), id: \.offset) { _, card in
            StudyCard(padding: 12, spacing: 8) {
                if card.concealed == true {
                    DisclosureGroup {
                        cardText(card.text)
                            .padding(.top, 6)
                    } label: {
                        Text(card.title).font(.subheadline.weight(.semibold))
                    }
                    .tint(progress.theme.accent)
                } else {
                    Text(card.title)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(progress.theme.ink)
                    cardText(card.text)
                }
            }
        }
    }

    private func cardText(_ text: String) -> some View {
        Text(text)
            .font(.subheadline)
            .foregroundStyle(progress.theme.ink)
            .fixedSize(horizontal: false, vertical: true)
            .frame(maxWidth: .infinity, alignment: .leading)
    }
}

struct StudyCourseUnitView: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @State private var audioScope = UUID()
    let stage: StudyCourseStage
    let unit: StudyCourseUnit
    let content: StudyContent

    var body: some View {
        StudyPage(audioScope: audioScope) {
            StudyCard(highlighted: true, padding: 14, spacing: 10) {
                HStack {
                    Text(studyL10n("%@ · 单元 %@", stage.code, String(format: "%02d", unit.number)))
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.accent)
                    Spacer()
                    Text("共 \(unit.lessons.count) 课")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
                Text(unit.title)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                StudyCourseUnitAudioStatus(unitID: unit.id)
                if stage.code != "C2" {
                    unitOverview
                }
            }

            if stage.code == "C2" {
                StudyCard(padding: 14, spacing: 10) {
                    DisclosureGroup("单元背景、材料与词卡 · 初听后展开") {
                        VStack(alignment: .leading, spacing: 10) {
                            unitOverview
                            unitResources
                        }
                        .padding(.top, 8)
                    }
                    .tint(progress.theme.accent)
                }
            } else {
                unitResources
            }

            StudySectionTitle("本单元课次")
            ForEach(unit.lessons) { lesson in
                let evaluation = progress.courseEvaluation(for: lesson.id)
                NavigationLink {
                    StudyCourseLessonView(stage: stage, unit: unit, lesson: lesson, content: content)
                } label: {
                    StudyCard(padding: 12, spacing: 6) {
                        HStack(alignment: .top, spacing: 10) {
                            ZStack {
                                RoundedRectangle(cornerRadius: 10, style: .continuous)
                                    .fill(evaluation?.isCompleted == true ? progress.theme.successSurface : progress.theme.highlightedSurface)
                                    .frame(width: 34, height: 34)
                                if evaluation?.isCompleted == true {
                                    Image(systemName: "checkmark")
                                        .font(.caption.weight(.bold))
                                        .foregroundStyle(progress.theme.success)
                                } else {
                                    Text(String(format: "%02d", lesson.number))
                                        .font(.caption.weight(.bold).monospacedDigit())
                                        .foregroundStyle(progress.theme.accent)
                                }
                            }
                            VStack(alignment: .leading, spacing: 4) {
                                HStack(spacing: 6) {
                                    Text(lesson.title)
                                        .font(.subheadline.weight(.bold))
                                        .foregroundStyle(progress.theme.ink)
                                    Text(lesson.tag)
                                        .font(.caption2.weight(.semibold))
                                        .foregroundStyle(progress.theme.accent)
                                        .padding(.horizontal, 6)
                                        .padding(.vertical, 2)
                                        .background(progress.theme.highlightedSurface, in: Capsule())
                                }
                                if stage.code != "C2" {
                                    Text(lesson.speakingFocus)
                                        .font(.caption)
                                        .foregroundStyle(progress.theme.mutedInk)
                                        .lineLimit(2)
                                }
                                if let evaluation {
                                    Label(LocalizedStringKey(evaluation.isCompleted ? "已完成" : evaluation.title),
                                          systemImage: evaluation.isCompleted ? "checkmark.circle.fill" : evaluation.symbol)
                                        .font(.caption2.weight(.semibold))
                                        .foregroundStyle(evaluation.isCompleted ? progress.theme.success : progress.theme.error)
                                }
                            }
                            Spacer(minLength: 4)
                            Image(systemName: "chevron.right")
                                .font(.caption.weight(.semibold))
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                    }
                }
                .buttonStyle(.plain)
            }

            if let note = unit.linkedAssetNote {
                StudyNotice(title: "素材衔接", symbol: "link", note: note)
            }
        }
        .studyDetail(studyL10n("单元 %@", String(format: "%02d", unit.number)), showsTabBar: false)
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                StudyAudioDownloadingBadge(packIDs: [unit.id])
            }
        }
        .loadsOfflineAudioPack(unit.id)
    }

    @ViewBuilder
    private var unitOverview: some View {
        Text(unit.summary)
            .font(.subheadline)
            .foregroundStyle(progress.theme.mutedInk)
            .fixedSize(horizontal: false, vertical: true)
        HStack(alignment: .top, spacing: 6) {
            Image(systemName: "target")
                .font(.caption)
                .foregroundStyle(progress.theme.accent)
            Text("单元任务：\(unit.unitTask)")
                .font(.caption)
                .foregroundStyle(progress.theme.ink)
                .fixedSize(horizontal: false, vertical: true)
        }
        .padding(10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
    }

    @ViewBuilder
    private var unitResources: some View {
        if unit.materialA != nil || unit.materialB != nil {
            StudyCourseMaterialsView(unitID: unit.id, materialA: unit.materialA, materialB: unit.materialB)
        }

        if let literacyTip = unit.literacyTip {
            StudyNotice(title: "穿插识字练习", symbol: "character.textbox", note: literacyTip)
        }

        StudySectionTitle("本单元核心词（点按发音）")
        ScrollView(.horizontal, showsIndicators: false) {
            HStack(spacing: 8) {
                ForEach(Array(unit.coreWords.enumerated()), id: \.offset) { index, item in
                    Button {
                        audio.speak(item.hebrew, rate: progress.speechRate, scope: audioScope,
                                    recordingKey: CourseRecordingField.coreWords.key(owner: unit.id, index: index, text: item.hebrew))
                    } label: {
                        VStack(alignment: .leading, spacing: 3) {
                            HStack(spacing: 6) {
                                HebrewText(text: item.hebrew, size: 20)
                                Image(systemName: "speaker.wave.2")
                                    .font(.caption2)
                                    .foregroundStyle(progress.theme.accent)
                            }
                            Text(item.transliteration.isEmpty ? item.meaningZh : "\(item.transliteration) · \(item.meaningZh)")
                                .font(.caption2)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        .padding(.horizontal, 12)
                        .padding(.vertical, 9)
                        .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                        .overlay {
                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                .strokeBorder(progress.theme.outline, lineWidth: 1)
                        }
                    }
                    .buttonStyle(.plain)
                    .studyCopyMenu(item.hebrew)
                }
            }
        }

        if !unit.keyExpressions.isEmpty {
            StudyCard(padding: 12, spacing: 6) {
                Text("要能说或写的表达")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(progress.theme.mutedInk)
                ForEach(unit.keyExpressions, id: \.self) { expr in
                    Text("• \(expr)")
                        .font(.caption)
                        .foregroundStyle(progress.theme.ink)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }
        }
    }
}

extension View {
    func loadsOfflineAudioPack(_ packID: String?) -> some View {
        modifier(StudyOfflineAudioPackLoader(packID: packID))
    }
}

struct StudyPackPinButton<Label: View>: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let pack: StudyWordPack
    let content: StudyContent
    @ViewBuilder let label: () -> Label

    var body: some View {
        Button {
            let willPin = !progress.isWordPackPinned(pack.id)
            progress.togglePinnedWordPack(pack.id)
            if willPin, !content.isFreeEdition || content.isFreePack(pack) {
                courseAudio.enqueueAutomaticDownloads(pack.offlineAudioPackIDs(in: content))
            }
        } label: {
            label()
        }
    }
}

private struct StudyOfflineAudioPackLoader: ViewModifier {
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let packID: String?

    func body(content: Content) -> some View {
        content.task(id: packID) {
            if let packID {
                courseAudio.enqueueAutomaticDownloads([packID], prioritize: true)
            }
        }
    }
}

private struct StudyCourseUnitAudioStatus: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let unitID: String

    var body: some View {
        Group {
            if let fraction = courseAudio.progress[unitID] {
                HStack(spacing: 8) {
                    ProgressView(value: fraction)
                        .frame(width: 56)
                        .accessibilityHidden(true)
                    Text(fraction >= 1 ? studyL10n("正在校验音频") : studyL10n("正在下载音频 %lld%%", Int(fraction * 100)))
                        .monospacedDigit()
                }
                .foregroundStyle(progress.theme.accent)
            } else {
                switch courseAudio.catalogStatus {
                case .unconfigured:
                    Label("此版本未配置离线音频", systemImage: "speaker.slash")
                case .checking:
                    Label("正在检查音频", systemImage: "arrow.down.circle")
                case .failed:
                    retry("无法连接音频目录", refresh: true)
                case .ready:
                    if let error = courseAudio.errors[unitID] {
                        retry(error, refresh: false)
                    } else if let offer = courseAudio.offers[unitID] {
                        if courseAudio.installed[unitID]?.offer == offer {
                            Label("音频已就绪", systemImage: "checkmark.circle.fill")
                                .foregroundStyle(progress.theme.success)
                        } else if courseAudio.isQueued(unitID) {
                            Label("等待下载音频", systemImage: "clock")
                        } else if courseAudio.isReady {
                            Button("下载离线音频", systemImage: "arrow.down.circle") {
                                courseAudio.enqueueAutomaticDownloads([unitID], prioritize: true)
                            }
                        } else {
                            Label("正在准备音频下载", systemImage: "arrow.down.circle")
                        }
                    } else {
                        Label("本单元暂无离线音频", systemImage: "speaker.slash")
                    }
                }
            }
        }
        .font(.caption.weight(.semibold))
        .foregroundStyle(progress.theme.mutedInk)
    }

    private func retry(_ message: String, refresh: Bool) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(message)
            Button("重试音频", systemImage: "arrow.clockwise") {
                courseAudio.enqueueAutomaticDownloads([unitID], prioritize: true, forceCatalogRefresh: refresh)
            }
        }
    }
}

struct StudyAudioDownloadingBadge: View {
    @Environment(StudyProgress.self) private var progress
    @Environment(StudyCourseAudioPacks.self) private var courseAudio
    let packIDs: [String]

    private var activeProgress: Double? {
        let fractions = packIDs.compactMap { courseAudio.progress[$0] }
        guard !fractions.isEmpty else { return nil }
        return fractions.reduce(0, +) / Double(fractions.count)
    }

    var body: some View {
        if let fraction = activeProgress {
            let clamped = min(1, max(0, fraction))
            ZStack {
                Circle()
                    .stroke(progress.theme.accent.opacity(0.22), lineWidth: 2)
                Circle()
                    .trim(from: 0, to: max(0.16, clamped))
                    .stroke(progress.theme.accent, style: StrokeStyle(lineWidth: 2, lineCap: .round))
                    .rotationEffect(.degrees(-90))
                    .animation(.easeInOut(duration: 0.25), value: clamped)
                Image(systemName: clamped >= 1 ? "checkmark" : "arrow.down")
                    .font(.system(size: 9, weight: .bold))
                    .foregroundStyle(progress.theme.accent)
                    .symbolEffect(.pulse, isActive: clamped < 1)
            }
            .frame(width: 22, height: 22)
            .accessibilityElement(children: .ignore)
            .accessibilityLabel(clamped >= 1 ? "正在校验音频" : "正在下载音频 \(Int(clamped * 100))%")
        }
    }
}

private struct StudyCourseMaterialsView: View {
    private enum MaterialTab: Hashable {
        case first, second, both
    }

    @Environment(StudyProgress.self) private var progress
    let unitID: String
    let materialA: StudyCourseMaterial?
    let materialB: StudyCourseMaterial?
    @State private var materialTab: MaterialTab = .first

    var body: some View {
        StudyCard(padding: 14, spacing: 10) {
            Label("双视角情景材料（信息差桌面）", systemImage: "doc.on.doc")
                .font(.caption.weight(.bold))
                .foregroundStyle(progress.theme.accent)
            StudySegments(
                title: "材料视角",
                options: [(.first, "材料甲"), (.second, "材料乙"), (.both, "对照")],
                selection: $materialTab,
                compact: true
            )
            if (materialTab == .first || materialTab == .both), let matA = materialA {
                materialCard(matA, field: .materialA)
            }
            if (materialTab == .second || materialTab == .both), let matB = materialB {
                materialCard(matB, field: .materialB)
            }
        }
    }

    private func materialCard(_ material: StudyCourseMaterial, field: CourseRecordingField) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(material.title)
                    .font(.caption2.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                Spacer()
                PronunciationButton(
                    hebrew: material.hebrew,
                    iconOnly: true,
                    recordingKey: field.key(owner: unitID, index: 0, text: material.hebrew)
                )
                StudyCopyButton(text: material.hebrew, iconOnly: true)
            }
            HebrewText(text: material.hebrew, size: 17)
                .frame(maxWidth: .infinity, alignment: .trailing)
            if let zh = material.noteZh {
                Text(zh)
                    .font(.caption2)
                    .foregroundStyle(progress.theme.mutedInk)
            }
        }
        .padding(10)
        .frame(maxWidth: .infinity, alignment: .leading)
        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
    }
}

struct StudyCourseLessonView: View {
    private enum ClassroomAct: Int, CaseIterable, Hashable {
        case warmup = 1
        case dialogue = 2
        case practice = 3
        case wrapup = 4

        var fullTitle: String {
            switch self {
            case .warmup: studyL10n("情景热身")
            case .dialogue: studyL10n("对话剧场")
            case .practice: studyL10n("实战演练")
            case .wrapup: studyL10n("课后小结")
            }
        }
    }

    private enum DialogueMode: String, CaseIterable, Identifiable, Hashable {
        case rehearsal, roleplay, blind, full

        var id: Self { self }

        var title: String {
            switch self {
            case .rehearsal: studyL10n("先演后读")
            case .roleplay: studyL10n("角色回应")
            case .blind: studyL10n("盲听闯关")
            case .full: studyL10n("双语精读")
            }
        }

        var symbol: String {
            switch self {
            case .rehearsal: "person.2.wave.2"
            case .roleplay: "theatermasks.fill"
            case .blind: "headphones"
            case .full: "book.fill"
            }
        }

        var subtitle: String {
            switch self {
            case .rehearsal: studyL10n("依照提示和私卡先开口，演完再展开双语示范")
            case .roleplay: studyL10n("选出或说出正确希伯来语回应，推动对方自动接话")
            case .blind: studyL10n("隐藏原文与中文，听懂并选对意思后推进下一句")
            case .full: studyL10n("完整展开双语原文与音译，适合自由通读与跟读")
            }
        }
    }

    private enum ReplyInputMode: Hashable {
        case choose, speak
    }

    private struct ReplyOption: Identifiable {
        let id: String
        let hebrew: String
        let unpointed: String
        let meaningZh: String
        let isCorrect: Bool
    }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @Environment(\.dismiss) private var dismiss
    @Environment(\.scenePhase) private var scenePhase

    let stage: StudyCourseStage
    let unit: StudyCourseUnit
    let lesson: StudyCourseLesson
    let content: StudyContent

    @State private var audioScope = UUID()
    @State private var noteAudioScope = UUID()
    @State private var act: ClassroomAct = .warmup
    @State private var showNiqqud = true
    @State private var slowAudio = false
    @State private var selectedDialogueMode: DialogueMode?
    @State private var showModeSheet = false
    @State private var dialogueIndex = 0
    @State private var visibleDialogueCount = 1
    @State private var partnerTyping = false
    @State private var replyInputMode: ReplyInputMode = .choose
    @State private var wrongReplyIndex: Int?
    @State private var revealedLineIndices: Set<Int> = []
    @State private var peekedHintIndices: Set<Int> = []
    @State private var selectedNoteLine: DialogueNote?
    @State private var shuffledChallengeOptions: [(offset: Int, element: StudyCourseChallengeOption)] = []
    @State private var pickedChallengeIndex: Int?
    @State private var showTransferReference = false
    @State private var replyTask: Task<Void, Never>?
    @State private var warmupDialogueTask: Task<Void, Never>?
    @State private var isPlayingWarmupDialogue = false
    @State private var heardWarmupDialogue = false
    @State private var isRepeatingLesson = false
    @State private var selectedEvaluation: CourseLessonEvaluation?

    private var effectiveEvaluation: CourseLessonEvaluation {
        selectedEvaluation ?? (!peekedHintIndices.isEmpty ? .hinted : .independent)
    }

    private var effectiveRate: Double {
        slowAudio ? 0.68 : progress.speechRate
    }

    private struct DialogueNote: Identifiable {
        let id: Int
        let line: StudyCourseDialogueLine
        let recordingKey: String?
    }

    private struct DialogueVariant {
        let label: String
        let subtitle: String?
        let lines: [StudyCourseDialogueLine]
        let recordingField: CourseRecordingField?
    }

    private func dialogueRecordingKey(_ line: StudyCourseDialogueLine, at index: Int, scene: Int) -> String? {
        let variants = dialogueVariants
        guard variants.indices.contains(scene) else { return nil }
        return variants[scene].recordingField?.key(owner: lesson.id, index: index, text: line.hebrew)
    }

    private var dialogueMode: DialogueMode {
        selectedDialogueMode ?? (lesson.dialoguePractice == nil ? .roleplay : .rehearsal)
    }

    private var currentDialoguePractice: StudyCourseDialoguePractice? {
        lesson.dialoguePractice.flatMap { $0.indices.contains(dialogueIndex) ? $0[dialogueIndex] : nil }
    }

    private var dialogueVariants: [DialogueVariant] {
        let isRoleSwap = lesson.variantDialogueTitle == "换角再说"
            || (lesson.variantDialogueTitle?.localizedCaseInsensitiveContains("swap") == true)
        var list: [DialogueVariant] = [
            DialogueVariant(label: isRoleSwap ? studyL10n("主对话") : studyL10n("对话 1"), subtitle: lesson.dialogueTitle,
                            lines: lesson.dialogue, recordingField: .dialogue)
        ]
        if let variant = lesson.variantDialogue, !variant.isEmpty {
            list.append(DialogueVariant(label: isRoleSwap ? studyL10n("换角再说") : studyL10n("对话 2"),
                                        subtitle: lesson.variantDialogueTitle, lines: variant, recordingField: .variantDialogue))
        }
        if let third = lesson.thirdDialogue, !third.isEmpty {
            list.append(DialogueVariant(label: studyL10n("第三场"), subtitle: lesson.thirdDialogueTitle,
                                        lines: third, recordingField: .thirdDialogue))
        }
        for (offset, dialogue) in (lesson.additionalDialogues ?? []).enumerated() {
            list.append(DialogueVariant(label: studyL10n("第 %lld 场", list.count + 1), subtitle: dialogue.title,
                                        lines: dialogue.lines, recordingField: .additionalDialogue(offset + 1)))
        }
        return list
    }

    private var lessonHasPointedText: Bool {
        let allVocab = lesson.activeVocab + lesson.receptiveVocab + lesson.recycledVocab
        let allLines = dialogueVariants.flatMap { $0.lines }
        return allVocab.contains { $0.hebrew != $0.unpointed } || allLines.contains { $0.hebrew != $0.unpointed }
    }

    private var currentDialogueVariant: DialogueVariant {
        let variants = dialogueVariants
        let safeIndex = min(max(0, dialogueIndex), variants.count - 1)
        return variants[safeIndex]
    }

    private var activeDialogueLines: [StudyCourseDialogueLine] {
        currentDialogueVariant.lines
    }

    var body: some View {
        StudyPage(audioScope: audioScope) {
            VStack(alignment: .leading, spacing: 8) {
                HStack(spacing: 6) {
                    ForEach(ClassroomAct.allCases, id: \.self) { step in
                        Button {
                            changeAct(to: step)
                        } label: {
                            Capsule()
                                .fill(step.rawValue <= act.rawValue ? progress.theme.accent : progress.theme.insetSurface)
                                .opacity(step == act ? 1.0 : (step.rawValue < act.rawValue ? 0.55 : 1.0))
                                .frame(height: 5)
                                .padding(.vertical, 6)
                        }
                        .buttonStyle(.plain)
                        .accessibilityLabel("第 \(step.rawValue) 幕：\(step.fullTitle)")
                    }
                }

                Text(studyL10n("%@ · 单元 %@ · %@", stage.code, String(format: "%02d", unit.number), act.fullTitle))
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                Text(lesson.title)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                StudyCourseUnitAudioStatus(unitID: unit.id)
            }

            switch act {
            case .warmup: warmupSection
            case .dialogue: dialogueSection
            case .practice: practiceSection
            case .wrapup: wrapupSection
            }
        }
        .studyDetail(studyL10n("第 %@ 课", String(format: "%02d", lesson.number)), showsTabBar: false)
        .onAppear {
            if shuffledChallengeOptions.isEmpty {
                shuffledChallengeOptions = Array(lesson.challengeOptions.enumerated()).shuffled()
            }
            resetDialogueProgress()
        }
        .onChange(of: lesson.id) { _, _ in
            shuffledChallengeOptions = Array(lesson.challengeOptions.enumerated()).shuffled()
            pickedChallengeIndex = nil
            selectedEvaluation = nil
        }
        .loadsOfflineAudioPack(unit.id)
        .onDisappear(perform: cancelDialoguePlayback)
        .onChange(of: scenePhase) { _, phase in
            if phase == .background { stopForLessonTransition() }
        }
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                StudyAudioDownloadingBadge(packIDs: [unit.id])

                if lessonHasPointedText {
                    Button {
                        showNiqqud.toggle()
                    } label: {
                        Text(LocalizedStringKey(showNiqqud ? "●点" : "○点"))
                            .font(.caption.weight(.bold))
                    }
                    .accessibilityLabel(showNiqqud ? "隐藏元音点" : "显示元音点")
                }

                Button {
                    slowAudio.toggle()
                } label: {
                    Text(slowAudio ? "0.68×" : "1.0×")
                        .font(.caption.weight(.bold))
                }
                .accessibilityLabel(slowAudio ? "恢复正常语速" : "切换慢速朗读")
            }
        }
        .safeAreaInset(edge: .bottom, spacing: 0) {
            let dialogueComplete = dialogueMode == .full || dialogueMode == .rehearsal || visibleDialogueCount >= activeDialogueLines.count
            StudyActionBar {
                HStack(spacing: 10) {
                    if let prev = ClassroomAct(rawValue: act.rawValue - 1) {
                        Button {
                            changeAct(to: prev)
                        } label: {
                            Text("上一幕")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle())
                    } else {
                        Text(LocalizedStringKey(heardWarmupDialogue ? "已听完，可进入对话" : "先听对话再进入"))
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                            .lineLimit(1)
                            .padding(.leading, 4)
                        Spacer(minLength: 4)
                    }

                    if let next = ClassroomAct(rawValue: act.rawValue + 1) {
                        Button {
                            changeAct(to: next)
                        } label: {
                            Label(nextActTitle(dialogueComplete: dialogueComplete), systemImage: "arrow.right")
                                .frame(maxWidth: act == .warmup ? nil : .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: !(act == .dialogue && !dialogueComplete)))
                    } else {
                        Button {
                            completeCurrentLesson()
                        } label: {
                            Label("完成本课", systemImage: "checkmark.circle.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: true))
                    }
                }
            }
        }
        .sheet(isPresented: $showModeSheet) {
            NavigationStack {
                StudyPage {
                    ForEach(DialogueMode.allCases.filter { $0 != .rehearsal || lesson.dialoguePractice != nil }) { mode in
                        let isSelected = dialogueMode == mode
                        Button {
                            selectedDialogueMode = mode
                            resetDialogueProgress()
                            showModeSheet = false
                        } label: {
                            HStack(alignment: .top, spacing: 12) {
                                Image(systemName: mode.symbol)
                                    .font(.title3)
                                    .foregroundStyle(progress.theme.accent)
                                    .frame(width: 30)
                                VStack(alignment: .leading, spacing: 3) {
                                    Text(mode.title)
                                        .font(.subheadline.weight(.bold))
                                        .foregroundStyle(progress.theme.ink)
                                    Text(mode.subtitle)
                                        .font(.caption)
                                        .foregroundStyle(progress.theme.mutedInk)
                                        .fixedSize(horizontal: false, vertical: true)
                                }
                                Spacer(minLength: 0)
                                if isSelected {
                                    Image(systemName: "checkmark.circle.fill")
                                        .foregroundStyle(progress.theme.accent)
                                }
                            }
                            .padding(14)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .background(
                                isSelected ? progress.theme.highlightedSurface : progress.theme.cardSurface,
                                in: RoundedRectangle(cornerRadius: 16, style: .continuous)
                            )
                            .overlay {
                                RoundedRectangle(cornerRadius: 16, style: .continuous)
                                    .strokeBorder(isSelected ? progress.theme.accent : progress.theme.outline, lineWidth: isSelected ? 1.5 : 1)
                            }
                        }
                        .buttonStyle(.plain)
                    }
                }
                .studyDetail("选择对话练习方式")
                .toolbar {
                    ToolbarItem(placement: .topBarTrailing) {
                        Button("关闭") { showModeSheet = false }
                    }
                }
            }
            .presentationDetents([.medium])
            .presentationDragIndicator(.visible)
        }
        .sheet(item: $selectedNoteLine, onDismiss: { audio.stop(scope: noteAudioScope) }) { entry in
            let line = entry.line
            let displayedLine = showNiqqud ? line.hebrew : line.unpointed
            NavigationStack {
                StudyPage(audioScope: noteAudioScope) {
                    StudyCard(highlighted: true, padding: 14, spacing: 10) {
                        HStack(alignment: .top, spacing: 4) {
                            HebrewText(text: displayedLine, size: 24)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                            StudyCopyButton(text: displayedLine, iconOnly: true)
                        }
                        if let tr = line.transliteration {
                            Text(tr)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        Text(line.meaningZh)
                            .font(.subheadline.weight(.medium))
                            .foregroundStyle(progress.theme.ink)
                        PronunciationButton(hebrew: line.hebrew, rate: effectiveRate, title: "播放此句", prominent: true,
                                            recordingKey: entry.recordingKey)
                    }
                    if let note = line.note {
                        StudyCard(padding: 14, spacing: 6) {
                            Text("语言点说明")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.accent)
                            Text(note)
                                .font(.subheadline)
                                .foregroundStyle(progress.theme.ink)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                    }
                }
                .studyDetail("句内语言点")
                .toolbar {
                    ToolbarItem(placement: .topBarTrailing) {
                        Button("完成") {
                            audio.stop(scope: noteAudioScope)
                            selectedNoteLine = nil
                        }
                    }
                }
            }
            .presentationDetents([.medium])
            .presentationDragIndicator(.visible)
        }
    }

    // MARK: - Act 1: Warm-up
    private var warmupSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            if lesson.listening != nil {
                listeningCard
                StudyHeroCard {
                    Text(lesson.scenario)
                        .font(.subheadline.weight(.semibold))
                        .foregroundStyle(Color.white)
                        .fixedSize(horizontal: false, vertical: true)
                    if stage.code != "C2" {
                        Text("开口重点：\(lesson.speakingFocus)")
                            .font(.caption)
                            .foregroundStyle(Color.white.opacity(0.88))
                            .fixedSize(horizontal: false, vertical: true)
                    }
                }
            } else {
                StudyHeroCard {
                    Text(lesson.scenario)
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(Color.white.opacity(0.84))
                        .fixedSize(horizontal: false, vertical: true)
                    Text(lesson.listenQuestion)
                        .font(.headline.weight(.bold))
                        .foregroundStyle(Color.white)
                        .fixedSize(horizontal: false, vertical: true)
                    Button {
                        toggleWarmupDialoguePlayback()
                    } label: {
                        HStack(spacing: 8) {
                            Image(systemName: isPlayingWarmupDialogue ? "stop.fill" : "play.fill")
                                .font(.caption.weight(.bold))
                            Text(LocalizedStringKey(isPlayingWarmupDialogue ? "停止播放" : (heardWarmupDialogue ? "再听一次" : "听对话")))
                                .font(.subheadline.weight(.bold))
                        }
                        .foregroundStyle(progress.theme.accent)
                        .padding(.horizontal, 18)
                        .padding(.vertical, 10)
                        .background(Color.white.opacity(0.95), in: Capsule())
                    }
                    .buttonStyle(.plain)
                    .padding(.top, 2)
                }
            }

            if lesson.dialoguePractice != nil, unit.materialA != nil || unit.materialB != nil {
                StudyCard(padding: 14, spacing: 8) {
                    DisclosureGroup(LocalizedStringKey(stage.code == "C2" ? "初听后查看材料甲、乙" : "查看材料甲、乙")) {
                        StudyCourseMaterialsView(unitID: unit.id, materialA: unit.materialA, materialB: unit.materialB)
                            .padding(.top, 8)
                    }
                    .tint(progress.theme.accent)
                }
            }

            if stage.code == "C2" {
                StudyCard(padding: 14, spacing: 8) {
                    DisclosureGroup("初听后查看词卡") {
                        VStack(alignment: .leading, spacing: 8) {
                            lessonVocabulary
                        }
                        .padding(.top, 8)
                    }
                    .tint(progress.theme.accent)
                }
            } else {
                lessonVocabulary
            }

            if let tip = lesson.coachingTip {
                StudyNotice(title: "带练建议", symbol: "lightbulb", note: tip, reminder: true)
            }
        }
    }

    private var listeningCard: some View {
        StudyCard(padding: 14, spacing: 10) {
            Label(LocalizedStringKey(lesson.listening?.title ?? "第一遍带着问题听"), systemImage: "headphones")
                .font(.subheadline.weight(.bold))
                .foregroundStyle(progress.theme.ink)
            Text(lesson.listenQuestion)
                .font(.caption)
                .foregroundStyle(progress.theme.mutedInk)
                .fixedSize(horizontal: false, vertical: true)
            if let listening = lesson.listening {
                ForEach(Array(listening.paragraphs.enumerated()), id: \.offset) { index, paragraph in
                    PronunciationButton(
                        hebrew: paragraph, rate: effectiveRate,
                        title: listening.paragraphs.count == 1 ? studyL10n("播放希伯来语") : studyL10n("播放第 %lld 段", index + 1),
                        prominent: true,
                        recordingKey: CourseRecordingField.listening.key(owner: lesson.id, index: index, text: paragraph)
                    )
                }
                DisclosureGroup(LocalizedStringKey(listening.note == nil ? "初听后查看原句" : "查看讲稿与带练说明")) {
                    VStack(alignment: .leading, spacing: 10) {
                        if let note = listening.note {
                            Text(note)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        ForEach(Array(listening.paragraphs.enumerated()), id: \.offset) { _, paragraph in
                            HStack(alignment: .top, spacing: 4) {
                                HebrewText(text: paragraph, size: 20)
                                    .frame(maxWidth: .infinity, alignment: .trailing)
                                StudyCopyButton(text: paragraph, iconOnly: true)
                            }
                        }
                    }
                    .padding(.top, 8)
                }
                .tint(progress.theme.accent)
            }
        }
    }

    @ViewBuilder
    private var lessonVocabulary: some View {
        let extraItems = lesson.receptiveVocab.enumerated().map { entry in
            (item: entry.element, tag: "听懂即可", field: CourseRecordingField.receptiveVocab, index: entry.offset)
        } + lesson.recycledVocab.enumerated().map { entry in
            (item: entry.element, tag: "复习旧词", field: CourseRecordingField.recycledVocab, index: entry.offset)
        }

        if !lesson.activeVocab.isEmpty || !extraItems.isEmpty {
            StudyCard(padding: 12, spacing: 8) {
                if !lesson.activeVocab.isEmpty {
                    Text("试着说")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.mutedInk)
                    ForEach(Array(lesson.activeVocab.enumerated()), id: \.offset) { index, item in
                        vocabRow(item, field: .activeVocab, index: index)
                    }
                }

                if !extraItems.isEmpty {
                    if !lesson.activeVocab.isEmpty {
                        Divider()
                            .padding(.vertical, 2)
                    }
                    DisclosureGroup {
                        VStack(alignment: .leading, spacing: 8) {
                            ForEach(Array(extraItems.enumerated()), id: \.offset) { _, entry in
                                vocabRow(entry.item, field: entry.field, index: entry.index, tag: entry.tag)
                            }
                        }
                        .padding(.top, 8)
                    } label: {
                        HStack {
                            Text("扩展认读与旧词复习")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Spacer()
                            Text("\(extraItems.count) 项")
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                    }
                    .tint(progress.theme.accent)
                }
            }
        }
    }

    private func vocabRow(_ item: StudyCourseWordItem, field: CourseRecordingField, index: Int, tag: String? = nil) -> some View {
        let displayedWord = showNiqqud ? item.hebrew : item.unpointed
        return Button {
            audio.speak(item.hebrew, rate: effectiveRate, scope: audioScope,
                        recordingKey: field.key(owner: lesson.id, index: index, text: item.hebrew))
        } label: {
            HStack(spacing: 10) {
                VStack(alignment: .leading, spacing: 2) {
                    HStack(spacing: 6) {
                        HebrewText(text: displayedWord, size: 19)
                        if !item.transliteration.isEmpty {
                            Text(item.transliteration)
                                .font(.caption2)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        if let tag {
                            Text(LocalizedStringKey(tag))
                                .font(.caption2.weight(.semibold))
                                .foregroundStyle(progress.theme.mutedInk)
                                .padding(.horizontal, 6)
                                .padding(.vertical, 2)
                                .background(progress.theme.cardSurface, in: Capsule())
                        }
                    }
                    Text(item.meaningZh)
                        .font(.caption)
                        .foregroundStyle(progress.theme.ink)
                }
                Spacer(minLength: 0)
                Image(systemName: "speaker.wave.2")
                    .font(.caption)
                    .foregroundStyle(progress.theme.accent)
            }
            .padding(10)
            .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
        }
        .buttonStyle(.plain)
        .studyCopyMenu(displayedWord)
    }

    // MARK: - Act 2: Action-Driven Interactive Dialogue Theater
    private var dialogueSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            // Single lightweight utility row (no double-stacked segmented controls)
            HStack(spacing: 8) {
                Button {
                    stopForLessonTransition()
                    showModeSheet = true
                } label: {
                    HStack(spacing: 6) {
                        Image(systemName: dialogueMode.symbol)
                            .font(.caption.weight(.bold))
                            .foregroundStyle(progress.theme.accent)
                        Text(dialogueMode.title)
                            .font(.caption.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                        Image(systemName: "chevron.down")
                            .font(.caption2.weight(.bold))
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    .padding(.horizontal, 12)
                    .padding(.vertical, 8)
                    .background(progress.theme.cardSurface, in: Capsule())
                    .overlay {
                        Capsule().strokeBorder(progress.theme.outline, lineWidth: 1)
                    }
                }
                .buttonStyle(.plain)

                Spacer(minLength: 0)

                let variants = dialogueVariants
                if lesson.dialoguePractice != nil {
                    Menu {
                        ForEach(Array(variants.enumerated()), id: \.offset) { index, variant in
                            Button(variant.subtitle ?? variant.label) {
                                dialogueIndex = index
                                resetDialogueProgress()
                            }
                        }
                    } label: {
                        Label("第 \(dialogueIndex + 1) 场 / 共 \(variants.count) 场", systemImage: "chevron.down")
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                } else if variants.count > 1 {
                    Button {
                        dialogueIndex = (dialogueIndex + 1) % variants.count
                        resetDialogueProgress()
                    } label: {
                        Text("\(currentDialogueVariant.label) (\(dialogueIndex + 1)/\(variants.count)) ⇄")
                            .font(.caption2.weight(.bold))
                            .foregroundStyle(progress.theme.accent)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 7)
                            .background(progress.theme.highlightedSurface, in: Capsule())
                    }
                    .buttonStyle(.plain)
                }

                if dialogueMode != .full && dialogueMode != .rehearsal {
                    let count = activeDialogueLines.count
                    Button {
                        resetDialogueProgress()
                    } label: {
                        Text("↺ 重演 (\(min(visibleDialogueCount, count))/\(count))")
                            .font(.caption2.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 7)
                            .background(progress.theme.insetSurface, in: Capsule())
                    }
                    .buttonStyle(.plain)
                }
            }

            if currentDialoguePractice != nil {
                StudySectionTitle(currentDialogueVariant.subtitle ?? currentDialogueVariant.label)
            } else if dialogueIndex > 0, let variantTitle = currentDialogueVariant.subtitle {
                if variantTitle == "换角再说" {
                    StudyNotice(
                        title: "换角再说",
                        symbol: "person.2.gobackward",
                        note: "互换提问与回答角色，用本课刚练熟的说法主动接住对话。",
                        reminder: true
                    )
                } else {
                    StudyNotice(
                        title: dialogueIndex == 2 ? "第三场递进" : "变化情境",
                        symbol: dialogueIndex == 2 ? "arrow.right.arrow.left.circle" : "arrow.triangle.branch",
                        note: variantTitle,
                        reminder: true
                    )
                }
            }

            if dialogueMode == .rehearsal, let practice = currentDialoguePractice {
                rehearsalSection(practice, lines: activeDialogueLines)
                    .id(dialogueIndex)
            } else {
                interactiveDialogue
            }
        }
    }

    private func rehearsalSection(_ practice: StudyCourseDialoguePractice, lines: [StudyCourseDialogueLine]) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            if let cue = practice.cue {
                StudyCard(padding: 14, spacing: 10) {
                    ForEach(Array(lines.prefix(cue.afterLineCount).enumerated()), id: \.offset) { index, line in
                        let displayedLine = showNiqqud ? line.hebrew : line.unpointed
                        Text(line.speaker)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                        HStack(alignment: .top, spacing: 8) {
                            HebrewText(text: displayedLine, size: 20)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                            StudyCopyButton(text: displayedLine, iconOnly: true)
                            PronunciationButton(hebrew: line.hebrew, iconOnly: true, rate: effectiveRate,
                                                recordingKey: dialogueRecordingKey(line, at: index, scene: dialogueIndex))
                        }
                    }
                    Label("先开口", systemImage: "mic")
                        .font(.subheadline.weight(.bold))
                        .foregroundStyle(progress.theme.accent)
                    Text(cue.prompt)
                        .font(.subheadline)
                        .foregroundStyle(progress.theme.ink)
                        .fixedSize(horizontal: false, vertical: true)
                }
            }

            StudyCoursePracticeCards(cards: practice.cards)

            StudyCard(padding: 14, spacing: 10) {
                DisclosureGroup(LocalizedStringKey(practice.cue == nil ? "查看双语对话" : "演完后查看双语示范")) {
                    VStack(alignment: .leading, spacing: 10) {
                        ForEach(Array(lines.enumerated()), id: \.offset) { index, line in
                            completedDialogueBubble(index: index, line: line)
                        }
                    }
                    .padding(.top, 8)
                }
                .tint(progress.theme.accent)
            }
        }
    }

    private var interactiveDialogue: some View {
        let lines = activeDialogueLines
        let total = lines.count
        let shownCount = dialogueMode == .full ? total : min(total, max(0, visibleDialogueCount))
        let visibleLines = Array(lines.prefix(shownCount))
        let isFinished = shownCount >= total
        let nextLine = !isFinished ? lines[shownCount] : nil

        return VStack(alignment: .leading, spacing: 12) {
            ForEach(Array(visibleLines.enumerated()), id: \.offset) { idx, line in
                completedDialogueBubble(index: idx, line: line)
            }

            if partnerTyping {
                HStack(spacing: 8) {
                    ProgressView()
                        .controlSize(.small)
                    Text(studyL10n("%@正在回应…", nextLine?.speaker ?? studyL10n("对方")))
                        .font(.caption.weight(.medium))
                        .foregroundStyle(progress.theme.mutedInk)
                }
                .padding(.horizontal, 14)
                .padding(.vertical, 10)
                .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 18, style: .continuous))
                .overlay {
                    RoundedRectangle(cornerRadius: 18, style: .continuous)
                        .strokeBorder(progress.theme.outline, lineWidth: 1)
                }
            }

            // Active turn interactive deck (roleplay)
            if !partnerTyping, dialogueMode == .roleplay, let nextLine, nextLine.isLearner {
                roleplayActionCard(targetIndex: shownCount, line: nextLine, allLines: lines)
            }

            // Active turn blind listening check
            if !partnerTyping, dialogueMode == .blind, shownCount > 0, !revealedLineIndices.contains(shownCount - 1) {
                blindActionCard(targetIndex: shownCount - 1, allLines: lines)
            }

            if isFinished && !partnerTyping && dialogueMode != .full {
                StudyNotice(
                    title: "本段对话交互完成",
                    symbol: "checkmark.seal.fill",
                    note: "你已完成全部回合回应，点击右下角「进入练习」开始实战演练。"
                )
            }
        }
    }

    private func completedDialogueBubble(index: Int, line: StudyCourseDialogueLine) -> some View {
        let isBlindHidden = dialogueMode == .blind && !revealedLineIndices.contains(index)
        let recordingKey = dialogueRecordingKey(line, at: index, scene: dialogueIndex)
        let displayedLine = showNiqqud ? line.hebrew : line.unpointed
        return VStack(alignment: line.isLearner ? .trailing : .leading, spacing: 4) {
            Text(line.speaker)
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.mutedInk)
                .padding(.horizontal, 4)

            VStack(alignment: .leading, spacing: 8) {
                if isBlindHidden {
                    HStack(spacing: 10) {
                        Button {
                            audio.speak(line.hebrew, rate: effectiveRate, scope: audioScope, recordingKey: recordingKey)
                        } label: {
                            Label("播放语音", systemImage: "speaker.wave.2.fill")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(Color.white)
                                .padding(.horizontal, 12)
                                .padding(.vertical, 7)
                                .background(progress.theme.primaryButton, in: Capsule())
                        }
                        .buttonStyle(.plain)
                        Text("听懂后在下方选出意思")
                            .font(.caption2)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                } else {
                    HStack(alignment: .top, spacing: 8) {
                        HebrewText(text: displayedLine, size: 20)
                            .frame(maxWidth: .infinity, alignment: .trailing)
                        StudyCopyButton(text: displayedLine, iconOnly: true)
                        PronunciationButton(hebrew: line.hebrew, iconOnly: true, rate: effectiveRate, minimumHitSize: 36,
                                            recordingKey: recordingKey)
                    }
                    if let tr = line.transliteration {
                        Text(tr)
                            .font(.caption2)
                            .foregroundStyle(progress.theme.mutedInk)
                    }
                    HStack(alignment: .center, spacing: 8) {
                        Text(line.meaningZh)
                            .font(.caption)
                            .foregroundStyle(progress.theme.ink)
                        Spacer(minLength: 0)
                        if line.note != nil {
                            Button {
                                stopForLessonTransition()
                                selectedNoteLine = DialogueNote(id: index, line: line, recordingKey: recordingKey)
                            } label: {
                                Label("语言点", systemImage: "lightbulb.fill")
                                    .font(.caption2.weight(.bold))
                                    .foregroundStyle(progress.theme.accent)
                                    .padding(.horizontal, 8)
                                    .padding(.vertical, 4)
                                    .background(progress.theme.highlightedSurface, in: Capsule())
                            }
                            .buttonStyle(.plain)
                        }
                    }
                }
            }
            .padding(12)
            .frame(maxWidth: .infinity, alignment: .leading)
            .background(
                line.isLearner ? progress.theme.highlightedSurface : progress.theme.cardSurface,
                in: RoundedRectangle(cornerRadius: 18, style: .continuous)
            )
            .overlay {
                RoundedRectangle(cornerRadius: 18, style: .continuous)
                    .strokeBorder(line.isLearner ? progress.theme.accent.opacity(0.35) : progress.theme.outline, lineWidth: 1)
            }
            .padding(line.isLearner ? .leading : .trailing, 22)
        }
    }

    private func roleplayActionCard(targetIndex: Int, line: StudyCourseDialogueLine, allLines: [StudyCourseDialogueLine]) -> some View {
        let options = replyOptions(for: targetIndex, in: allLines)
        let isPeeked = peekedHintIndices.contains(targetIndex)

        return StudyCard(highlighted: true, padding: 14, spacing: 10) {
            HStack(alignment: .top, spacing: 8) {
                Text("轮到你回应：\(line.meaningZh)")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                    .fixedSize(horizontal: false, vertical: true)
                Spacer(minLength: 0)
                Button {
                    replyInputMode = replyInputMode == .choose ? .speak : .choose
                    wrongReplyIndex = nil
                } label: {
                    Text(LocalizedStringKey(replyInputMode == .choose ? "切到开口说" : "切到选句回应"))
                        .font(.caption2.weight(.bold))
                        .foregroundStyle(progress.theme.mutedInk)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(progress.theme.insetSurface, in: Capsule())
                }
                .buttonStyle(.plain)
            }

            if replyInputMode == .choose {
                ForEach(Array(options.enumerated()), id: \.offset) { idx, option in
                    let isWrong = wrongReplyIndex == idx
                    Button {
                        if option.isCorrect {
                            completeLearnerTurn(in: allLines)
                        } else {
                            wrongReplyIndex = idx
                            audio.playFeedback(.wrong, scope: audioScope)
                        }
                    } label: {
                        VStack(alignment: .leading, spacing: 4) {
                            HebrewText(text: showNiqqud ? option.hebrew : option.unpointed, size: 19)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                            if isWrong {
                                Text("× 这句意思是「\(option.meaningZh)」，再选一句")
                                    .font(.caption2.weight(.semibold))
                                    .foregroundStyle(progress.theme.error)
                            }
                        }
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(
                            isWrong ? progress.theme.errorSurface : progress.theme.insetSurface,
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                        .overlay {
                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                .strokeBorder(isWrong ? progress.theme.error : .clear, lineWidth: 1)
                        }
                    }
                    .buttonStyle(.plain)
                }
            } else {
                if isPeeked, let hint = line.hint {
                    HebrewText(text: hint, size: 18)
                        .frame(maxWidth: .infinity, alignment: .trailing)
                        .padding(10)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                }
                HStack(spacing: 8) {
                    Button {
                        completeLearnerTurn(in: allLines)
                    } label: {
                        Label("已说出，核对并继续", systemImage: "mic.fill")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle(prominent: true))

                    if line.hint != nil && !isPeeked {
                        Button {
                            peekedHintIndices.insert(targetIndex)
                        } label: {
                            Text("偷看首词")
                        }
                        .buttonStyle(StudyButtonStyle())
                    }
                }
            }
        }
    }

    private func blindActionCard(targetIndex: Int, allLines: [StudyCourseDialogueLine]) -> some View {
        let options = replyOptions(for: targetIndex, in: allLines)
        return StudyCard(highlighted: true, padding: 14, spacing: 10) {
            Text("听懂上面那句了吗？选出意思推进剧情：")
                .font(.caption.weight(.bold))
                .foregroundStyle(progress.theme.accent)
            ForEach(Array(options.enumerated()), id: \.offset) { idx, option in
                let isWrong = wrongReplyIndex == idx
                Button {
                    if option.isCorrect {
                        wrongReplyIndex = nil
                        revealedLineIndices.insert(targetIndex)
                        audio.playFeedback(.correct, scope: audioScope)
                        scheduleDialogueReplies(in: allLines)
                    } else {
                        wrongReplyIndex = idx
                        audio.playFeedback(.wrong, scope: audioScope)
                    }
                } label: {
                    Text((isWrong ? studyL10n("× 再听一遍试试：") : "") + option.meaningZh)
                        .font(.caption.weight(.semibold))
                        .foregroundStyle(isWrong ? progress.theme.error : progress.theme.ink)
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(
                            isWrong ? progress.theme.errorSurface : progress.theme.insetSurface,
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                }
                .buttonStyle(.plain)
            }
        }
    }

    private func replyOptions(for targetIndex: Int, in lines: [StudyCourseDialogueLine]) -> [ReplyOption] {
        guard targetIndex >= 0 && targetIndex < lines.count else { return [] }
        let target = lines[targetIndex]
        let lessonWideLines = dialogueVariants.flatMap { $0.lines }
        let primarySource = dialogueMode == .roleplay && target.isLearner
            ? lessonWideLines.filter(\.isLearner)
            : lines
        let fallbackSource = lines + lessonWideLines
        let combined = primarySource + fallbackSource
        var seenHebrew: Set<String> = [target.hebrew]
        var pool: [ReplyOption] = []
        for (idx, line) in combined.enumerated() where seenHebrew.insert(line.hebrew).inserted {
            pool.append(ReplyOption(id: "\(idx)-\(line.hebrew)", hebrew: line.hebrew, unpointed: line.unpointed, meaningZh: line.meaningZh, isCorrect: false))
        }
        var distractors: [ReplyOption] = []
        if !pool.isEmpty {
            for i in 0..<pool.count where distractors.count < 2 {
                let candidate = pool[(targetIndex + i * 2) % pool.count]
                if !distractors.contains(where: { $0.hebrew == candidate.hebrew }) {
                    distractors.append(candidate)
                }
            }
        }
        let all = [ReplyOption(id: "correct-\(targetIndex)", hebrew: target.hebrew, unpointed: target.unpointed, meaningZh: target.meaningZh, isCorrect: true)] + distractors
        let shift = targetIndex % max(1, all.count)
        return Array(all[shift...] + all[..<shift])
    }

    private func changeAct(to next: ClassroomAct) {
        guard act != next else { return }
        stopForLessonTransition()
        act = next
    }

    private func stopForLessonTransition() {
        let hadPendingReply = replyTask != nil
        cancelDialoguePlayback()
        guard hadPendingReply else { return }

        // Keep the accepted answer and make the pending lines available for manual replay.
        let lines = activeDialogueLines
        switch dialogueMode {
        case .roleplay:
            while visibleDialogueCount < lines.count && !lines[visibleDialogueCount].isLearner {
                visibleDialogueCount += 1
            }
        case .blind:
            if visibleDialogueCount < lines.count { visibleDialogueCount += 1 }
        case .full, .rehearsal:
            break
        }
    }

    private func cancelDialoguePlayback() {
        replyTask?.cancel()
        replyTask = nil
        warmupDialogueTask?.cancel()
        warmupDialogueTask = nil
        isPlayingWarmupDialogue = false
        partnerTyping = false
        audio.stop(scope: audioScope)
    }

    private func toggleWarmupDialoguePlayback() {
        if isPlayingWarmupDialogue {
            cancelDialoguePlayback()
            return
        }
        let lines = dialogueVariants.first?.lines ?? []
        guard !lines.isEmpty else { return }
        let text = lines.map(\.hebrew).joined(separator: " ")
        let wholeKey = CourseRecordingField.demonstration.key(owner: lesson.id, index: 0, text: text)
        let clips: [(text: String, key: String?)]
        if audio.prefersRecordings && audio.hasDownloadedRecording(for: wholeKey) {
            clips = [(text, wholeKey)]
        } else {
            clips = lines.enumerated().map { ($0.element.hebrew, dialogueRecordingKey($0.element, at: $0.offset, scene: 0)) }
        }
        cancelDialoguePlayback()
        isPlayingWarmupDialogue = true
        let cancellationID = audio.playbackCancellationID
        warmupDialogueTask = Task { @MainActor in
            defer {
                if !Task.isCancelled {
                    isPlayingWarmupDialogue = false
                    warmupDialogueTask = nil
                }
            }
            for (index, clip) in clips.enumerated() {
                guard !Task.isCancelled, audio.playbackCancellationID == cancellationID else { return }
                audio.speak(clip.text, rate: effectiveRate, scope: audioScope, recordingKey: clip.key)
                guard await audio.waitForPronunciationToFinish(scope: audioScope) else { return }
                if index + 1 < clips.count {
                    try? await Task.sleep(for: .milliseconds(250))
                }
            }
            if !Task.isCancelled && audio.playbackCancellationID == cancellationID {
                heardWarmupDialogue = true
            }
        }
    }

    private func nextActTitle(dialogueComplete: Bool) -> String {
        switch act {
        case .warmup: studyL10n("进入对话")
        case .dialogue: dialogueComplete ? studyL10n("进入练习") : studyL10n("跳过，直接练习")
        case .practice: studyL10n("查看小结")
        case .wrapup: studyL10n("下一幕")
        }
    }

    private func completeCurrentLesson() {
        cancelDialoguePlayback()
        let shouldRecordAttempt = isRepeatingLesson || progress.courseEvaluation(for: lesson.id) == nil
        progress.setCourseEvaluation(effectiveEvaluation, for: lesson, recordsNewAttempt: shouldRecordAttempt)
        isRepeatingLesson = false
        audio.playFeedback(.correct, scope: UUID())
        dismiss()
    }

    private func resetDialogueProgress() {
        cancelDialoguePlayback()
        wrongReplyIndex = nil
        revealedLineIndices.removeAll()
        peekedHintIndices.removeAll()
        let lines = activeDialogueLines
        if dialogueMode == .full {
            visibleDialogueCount = lines.count
        } else if let first = lines.first {
            visibleDialogueCount = first.isLearner && dialogueMode == .roleplay ? 0 : 1
        } else {
            visibleDialogueCount = 0
        }
    }

    private func completeLearnerTurn(in lines: [StudyCourseDialogueLine]) {
        guard visibleDialogueCount < lines.count else { return }
        let index = visibleDialogueCount
        let myLine = lines[index]
        wrongReplyIndex = nil
        visibleDialogueCount += 1
        audio.playFeedback(.correct, scope: audioScope)
        audio.speak(myLine.hebrew, rate: effectiveRate, scope: audioScope,
                    recordingKey: dialogueRecordingKey(myLine, at: index, scene: dialogueIndex))
        scheduleDialogueReplies(in: lines)
    }

    private func scheduleDialogueReplies(in lines: [StudyCourseDialogueLine]) {
        replyTask?.cancel()
        let cancellationID = audio.playbackCancellationID
        let roleplay = dialogueMode == .roleplay
        replyTask = Task { @MainActor in
            guard !Task.isCancelled else { return }
            while visibleDialogueCount < lines.count, !roleplay || !lines[visibleDialogueCount].isLearner {
                partnerTyping = roleplay
                await audio.waitForPronunciationToFinish(scope: audioScope)
                guard !Task.isCancelled else { return }
                try? await Task.sleep(for: .milliseconds(350))
                guard !Task.isCancelled else { return }
                guard audio.playbackCancellationID == cancellationID else {
                    stopForLessonTransition()
                    return
                }
                partnerTyping = false
                let index = visibleDialogueCount
                let reply = lines[index]
                visibleDialogueCount += 1
                audio.speak(reply.hebrew, rate: effectiveRate, scope: audioScope,
                            recordingKey: dialogueRecordingKey(reply, at: index, scene: dialogueIndex))
                if !roleplay { break }
            }
            replyTask = nil
        }
    }

    // MARK: - Act 3: Practice & Transfer
    private var practiceSection: some View {
        VStack(alignment: .leading, spacing: 12) {
            StudyCard(padding: 14, spacing: 10) {
                Text("阶段 1 · 撤提示快速回应")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                Text(lesson.challengePrompt)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)

                let options = shuffledChallengeOptions.isEmpty
                    ? Array(lesson.challengeOptions.enumerated())
                    : shuffledChallengeOptions
                ForEach(Array(options.enumerated()), id: \.offset) { displayIdx, entry in
                    let option = entry.element
                    let isPicked = pickedChallengeIndex == displayIdx
                    Button {
                        pickedChallengeIndex = displayIdx
                        audio.playFeedback(option.isCorrect ? .correct : .wrong, scope: audioScope)
                        audio.speak(option.hebrew, rate: effectiveRate, scope: audioScope,
                                    recordingKey: CourseRecordingField.challengeOptions.key(owner: lesson.id, index: entry.offset, text: option.hebrew))
                    } label: {
                        VStack(alignment: .leading, spacing: 4) {
                            HebrewText(text: option.hebrew, size: 19)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                            if isPicked {
                                Text((option.isCorrect ? studyL10n("✓ 准确回应：") : studyL10n("× 再想想：")) + option.meaningZh)
                                    .font(.caption.weight(.semibold))
                                    .foregroundStyle(option.isCorrect ? progress.theme.success : progress.theme.error)
                            } else {
                                Text("点击选择并朗读")
                                    .font(.caption2)
                                    .foregroundStyle(progress.theme.mutedInk)
                            }
                        }
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(
                            isPicked
                                ? (option.isCorrect ? progress.theme.successSurface : progress.theme.errorSurface)
                                : progress.theme.insetSurface,
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                    }
                    .buttonStyle(.plain)
                }
            }

            if lesson.splitRoleCard != nil || lesson.swapCheck != nil || lesson.closedBookDrill != nil {
                StudyCard(padding: 14, spacing: 10) {
                    Text("阶段 2 · 合卷与分角色核对")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.accent)

                    if let splitCard = lesson.splitRoleCard {
                        VStack(alignment: .leading, spacing: 4) {
                            Label("角色信息卡", systemImage: "rectangle.split.2x1")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Text(splitCard)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(10)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    }

                    if let swapCheck = lesson.swapCheck {
                        VStack(alignment: .leading, spacing: 4) {
                            Label("关键追问", systemImage: "arrow.left.arrow.right")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Text(swapCheck)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(10)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    }

                    if let closedBook = lesson.closedBookDrill {
                        VStack(alignment: .leading, spacing: 4) {
                            Label("合上课稿", systemImage: "book.closed")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                            Text(closedBook)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                                .fixedSize(horizontal: false, vertical: true)
                        }
                        .padding(10)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    }
                }
            }

            if let cards = lesson.practiceCards {
                StudyCoursePracticeCards(cards: cards)
            }

            StudyCard(highlighted: true, padding: 14, spacing: 10) {
                HStack {
                    Text(LocalizedStringKey(lesson.splitRoleCard != nil || lesson.swapCheck != nil || lesson.closedBookDrill != nil ? "阶段 3 · 换条件独立演练" : "阶段 2 · 换条件独立演练"))
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.accent)
                    Spacer()
                    Button {
                        withAnimation(.spring(response: 0.28, dampingFraction: 0.8)) {
                            showTransferReference.toggle()
                        }
                    } label: {
                        Text(LocalizedStringKey(showTransferReference ? "收起参考" : "查看参考"))
                            .font(.caption.weight(.bold))
                            .foregroundStyle(progress.theme.accent)
                    }
                    .buttonStyle(.plain)
                }
                Text(lesson.transferTask)
                    .font(.subheadline)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)

                if showTransferReference {
                    Text(lesson.transferReference)
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                        .padding(10)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(progress.theme.insetSurface, in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                }
            }

            StudyCard(padding: 14, spacing: 6) {
                Label("本课语言规律", systemImage: "book.pages")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                Text(lesson.grammarNote)
                    .font(.caption)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)
            }
        }
    }

    // MARK: - Act 4: Wrap-up & SRS Sync
    private var wrapupSection: some View {
        let hasReviewWords = lesson.activeVocab.contains { $0.wordId != nil }
        return VStack(alignment: .leading, spacing: 12) {
            if !lesson.activeVocab.isEmpty {
                StudyCard(padding: 12, spacing: 8) {
                    Text("回顾本课表达 · 点击跟读")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.mutedInk)
                    ForEach(Array(lesson.activeVocab.enumerated()), id: \.offset) { index, item in
                        vocabRow(item, field: .activeVocab, index: index)
                    }
                }
            }

            StudyCard(padding: 14, spacing: 8) {
                Label("已学完本课核心内容", systemImage: "checkmark.seal.fill")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.success)
                Text(hasReviewWords
                     ? "选择本课掌握情况后点击下方「完成本课」，系统会将对应主动词汇同步到间隔复习。"
                     : "选择本课掌握情况后点击下方「完成本课」保存学习进度并返回单元。")
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)

                ForEach(CourseLessonEvaluation.allCases) { option in
                    let active = effectiveEvaluation == option
                    Button {
                        audio.playSelectionHaptic()
                        selectedEvaluation = option
                    } label: {
                        HStack(spacing: 10) {
                            Image(systemName: option.symbol)
                                .foregroundStyle(active ? progress.theme.accent : progress.theme.mutedInk)
                            VStack(alignment: .leading, spacing: 2) {
                                Text(option.title)
                                    .font(.subheadline.weight(.semibold))
                                    .foregroundStyle(progress.theme.ink)
                                Text(option.subtitle)
                                    .font(.caption2)
                                    .foregroundStyle(progress.theme.mutedInk)
                            }
                            Spacer(minLength: 0)
                            if active {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundStyle(progress.theme.accent)
                            }
                        }
                        .padding(10)
                        .frame(maxWidth: .infinity, minHeight: 44, alignment: .leading)
                        .background(active ? progress.theme.highlightedSurface : progress.theme.insetSurface,
                                    in: RoundedRectangle(cornerRadius: 12, style: .continuous))
                    }
                    .buttonStyle(.plain)
                    .accessibilityAddTraits(active ? .isSelected : [])
                }
            }

            Button {
                isRepeatingLesson = true
                heardWarmupDialogue = false
                dialogueIndex = 0
                resetDialogueProgress()
                shuffledChallengeOptions = Array(lesson.challengeOptions.enumerated()).shuffled()
                pickedChallengeIndex = nil
                selectedEvaluation = nil
                showTransferReference = false
                changeAct(to: .warmup)
            } label: {
                Label("重新练习本课", systemImage: "arrow.clockwise")
                    .frame(maxWidth: .infinity)
            }
            .buttonStyle(StudyButtonStyle())
        }
    }
}

private struct StudyCourseSkipExamView: View {
    private struct ExamQuestion: Identifiable {
        let id: String
        let unitTitle: String
        let prompt: String
        let options: [(offset: Int, element: StudyCourseChallengeOption)]
    }

    @Environment(StudyProgress.self) private var progress
    @Environment(StudyAudio.self) private var audio
    @State private var audioScope = UUID()
    let targetCode: String
    let prerequisiteStage: StudyCourseStage
    let onFinish: () -> Void

    @State private var questions: [ExamQuestion] = []
    @State private var currentIndex = 0
    @State private var selectedOptionIndex: Int?
    @State private var correctCount = 0
    @State private var finished = false

    private var requiredCorrectCount: Int {
        max(1, Int(ceil(Double(questions.count) * 0.8)))
    }

    var body: some View {
        StudyPage(audioScope: audioScope) {
            if finished {
                resultView
            } else if currentIndex < questions.count {
                let q = questions[currentIndex]
                VStack(alignment: .leading, spacing: 12) {
                    HStack {
                        Text("\(prerequisiteStage.code) 跳级考核 · 第 \(currentIndex + 1) / \(questions.count) 题")
                            .font(.caption.weight(.bold))
                            .foregroundStyle(progress.theme.accent)
                        Spacer()
                        Text("答对 ≥ \(requiredCorrectCount) 题解锁 \(targetCode)")
                            .font(.caption2)
                            .foregroundStyle(progress.theme.mutedInk)
                    }

                    ProgressView(value: Double(currentIndex + 1), total: Double(max(1, questions.count)))
                        .tint(progress.theme.accent)

                    StudyCard(padding: 16, spacing: 12) {
                        Text(q.unitTitle)
                            .font(.caption.weight(.semibold))
                            .foregroundStyle(progress.theme.mutedInk)
                        Text(q.prompt)
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                            .fixedSize(horizontal: false, vertical: true)

                        ForEach(Array(q.options.enumerated()), id: \.offset) { idx, entry in
                            let opt = entry.element
                            let isPicked = selectedOptionIndex == idx
                            let revealed = selectedOptionIndex != nil
                            Button {
                                guard selectedOptionIndex == nil else { return }
                                selectedOptionIndex = idx
                                if opt.isCorrect { correctCount += 1 }
                                audio.playFeedback(opt.isCorrect ? .correct : .wrong, scope: audioScope)
                                audio.speak(opt.hebrew, rate: progress.speechRate, scope: audioScope,
                                            recordingKey: CourseRecordingField.challengeOptions.key(
                                                owner: q.id, index: entry.offset, text: opt.hebrew))
                            } label: {
                                VStack(alignment: .leading, spacing: 4) {
                                    HebrewText(text: opt.hebrew, size: 19)
                                        .frame(maxWidth: .infinity, alignment: .trailing)
                                    if revealed && (isPicked || opt.isCorrect) {
                                        Text((opt.isCorrect ? "✓ " : "× ") + opt.meaningZh)
                                            .font(.caption.weight(.semibold))
                                            .foregroundStyle(opt.isCorrect ? progress.theme.success : progress.theme.error)
                                    }
                                }
                                .padding(12)
                                .frame(maxWidth: .infinity, alignment: .leading)
                                .background(
                                    revealed && (isPicked || opt.isCorrect)
                                        ? (opt.isCorrect ? progress.theme.successSurface : progress.theme.errorSurface)
                                        : progress.theme.insetSurface,
                                    in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                                )
                            }
                            .buttonStyle(.plain)
                        }
                    }

                    if selectedOptionIndex != nil {
                        Button {
                            audio.stop(scope: audioScope)
                            if currentIndex + 1 < questions.count {
                                currentIndex += 1
                                selectedOptionIndex = nil
                            } else {
                                if correctCount >= requiredCorrectCount {
                                    progress.unlockCourseStageByExam(targetCode)
                                }
                                finished = true
                            }
                        } label: {
                            Text(LocalizedStringKey(currentIndex + 1 < questions.count ? "下一题" : "查看考核结果"))
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: true))
                    }
                }
            }
        }
        .studyDetail("跳级考核")
        .toolbar {
            ToolbarItem(placement: .topBarTrailing) {
                Button("关闭") {
                    audio.stop(scope: audioScope)
                    onFinish()
                }
            }
        }
        .onAppear {
            if questions.isEmpty {
                questions = buildQuestions()
            }
        }
    }

    private var resultView: some View {
        let passed = correctCount >= requiredCorrectCount
        return StudyCard(highlighted: passed, padding: 18, spacing: 12) {
            HStack(spacing: 10) {
                Image(systemName: passed ? "checkmark.seal.fill" : "exclamationmark.triangle.fill")
                    .font(.title2)
                    .foregroundStyle(passed ? progress.theme.success : progress.theme.reminder)
                VStack(alignment: .leading, spacing: 2) {
                    Text(passed ? studyL10n("考核通过！已解锁 %@", targetCode) : studyL10n("暂未通过跳级考核"))
                        .font(.headline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Text(studyL10n("本次答对 %lld / %lld 题（通过线：%lld 题）", correctCount, questions.count, requiredCorrectCount))
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            Text(passed
                 ? studyL10n("你已掌握 %@ 核心交际表达，%@ 阶段已为你解锁。", prerequisiteStage.code, targetCode)
                 : studyL10n("建议先复习 %@ 的薄弱单元，准备好后随时可以重新参加考核。", prerequisiteStage.code))
                .font(.subheadline)
                .foregroundStyle(progress.theme.ink)
                .fixedSize(horizontal: false, vertical: true)

            if passed {
                Button {
                    onFinish()
                } label: {
                    Text("进入 \(targetCode) 阶段")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
            } else {
                HStack(spacing: 10) {
                    Button {
                        questions = buildQuestions()
                        currentIndex = 0
                        selectedOptionIndex = nil
                        correctCount = 0
                        finished = false
                    } label: {
                        Text("重新考核")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle(prominent: true))

                    Button {
                        onFinish()
                    } label: {
                        Text("返回学习")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle())
                }
            }
        }
    }

    private func buildQuestions() -> [ExamQuestion] {
        let perUnit = prerequisiteStage.units.compactMap { unit -> ExamQuestion? in
            guard let lesson = unit.lessons.randomElement() else { return nil }
            return ExamQuestion(
                id: lesson.id,
                unitTitle: studyL10n("单元 %@ · %@", String(format: "%02d", unit.number), unit.title),
                prompt: lesson.challengePrompt,
                options: Array(lesson.challengeOptions.enumerated()).shuffled()
            )
        }
        return Array(perUnit.shuffled().prefix(6))
    }
}
