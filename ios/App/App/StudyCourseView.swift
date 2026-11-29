import SwiftUI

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
    let pack: StudyWordPack
    let content: StudyContent

    var body: some View {
        if let stage = progress.currentCourseStage(in: content.courses) {
            let total = max(1, stage.allLessons.count)
            let completed = progress.completedLessonCount(in: stage)
            let recommended = progress.nextRecommendedLesson(in: stage)

            VStack(alignment: .leading, spacing: 14) {
                StudyHeroCard {
                    HStack(spacing: 14) {
                        StudyProgressRing(value: Double(completed), total: Double(total))
                        VStack(alignment: .leading, spacing: 4) {
                            Text("现代希伯来语课程 · 当前 \(stage.code)")
                                .font(.caption.weight(.bold))
                                .foregroundStyle(Color.white.opacity(0.85))
                            Text(stage.title)
                                .font(.title3.weight(.bold))
                                .foregroundStyle(Color.white)
                            Text("已完成 \(completed) / \(stage.allLessons.count) 课 · 7 阶段路线")
                                .font(.caption)
                                .monospacedDigit()
                                .foregroundStyle(Color.white.opacity(0.86))
                        }
                        Spacer(minLength: 0)
                    }

                    Text(stage.subtitle)
                        .font(.caption)
                        .foregroundStyle(Color.white.opacity(0.9))
                        .fixedSize(horizontal: false, vertical: true)

                    HStack(spacing: 10) {
                        NavigationLink {
                            StudyCourseHomeView(pack: pack, content: content)
                        } label: {
                            Label("进入课程空间", systemImage: "map.fill")
                                .font(.subheadline.weight(.semibold))
                                .foregroundStyle(progress.theme.accent)
                                .frame(maxWidth: .infinity, minHeight: 42)
                                .background(Color.white, in: RoundedRectangle(cornerRadius: 14, style: .continuous))
                        }
                        .buttonStyle(.plain)

                        if let recommended {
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

                StudyCard(padding: 14, spacing: 10) {
                    HStack {
                        Text("\(stage.code) 单元速览")
                            .font(.subheadline.weight(.bold))
                            .foregroundStyle(progress.theme.ink)
                        Spacer()
                        NavigationLink {
                            StudyCourseHomeView(pack: pack, content: content)
                        } label: {
                            Text("全部阶段与单元 ›")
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
                                    Text(unit.coreWords.map(\.hebrew).joined(separator: " · "))
                                        .font(.caption)
                                        .foregroundStyle(progress.theme.mutedInk)
                                        .lineLimit(1)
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
    }
}

struct StudyCourseHomeView: View {
    @Environment(StudyProgress.self) private var progress
    @EnvironmentObject private var audio: StudyAudio
    let pack: StudyWordPack?
    let content: StudyContent
    @State private var selectedCode: String = "Pre-A1"
    @State private var showCapstoneDetails = false
    @State private var examTargetCode: String?

    private var selectedStage: StudyCourseStage? {
        content.courses.first { $0.code == selectedCode }
    }

    private var selectedRoadmap: CourseStageRoadmap {
        CourseStageRoadmap.all.first { $0.code == selectedCode } ?? CourseStageRoadmap.all[0]
    }

    private func prerequisiteStage(for code: String) -> StudyCourseStage? {
        guard let idx = StudyProgress.courseStageOrder.firstIndex(of: code), idx > 0 else { return nil }
        let prevCode = StudyProgress.courseStageOrder[idx - 1]
        return content.courses.first { $0.code == prevCode }
    }

    var body: some View {
        let isUnlocked = progress.isCourseStageUnlocked(selectedCode, in: content.courses)
        StudyPage {
            stageSwitcherBar

            if !isUnlocked {
                lockedStageCard(selectedRoadmap, availableStage: selectedStage)
            } else if let stage = selectedStage {
                activeStageContent(stage)
            } else {
                upcomingStageCard(selectedRoadmap, isUnlocked: true)
            }
        }
        .studyDetail("现代希伯来语课程", showsTabBar: false)
        .onAppear {
            let saved = progress.activeCourseStageCode
            selectedCode = progress.isCourseStageUnlocked(saved, in: content.courses) ? saved : "Pre-A1"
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
            if let pack {
                ToolbarItem(placement: .topBarTrailing) {
                    let pinned = progress.isWordPackPinned(pack.id)
                    Button {
                        progress.togglePinnedWordPack(pack.id)
                    } label: {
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
                ForEach(CourseStageRoadmap.all) { item in
                    let isSelected = item.code == selectedCode
                    let isAvailable = content.courses.contains { $0.code == item.code }
                    let isUnlocked = progress.isCourseStageUnlocked(item.code, in: content.courses)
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
                            Text(item.name)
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

    private func lockedStageCard(_ roadmap: CourseStageRoadmap, availableStage: StudyCourseStage?) -> some View {
        let idx = StudyProgress.courseStageOrder.firstIndex(of: roadmap.code) ?? 1
        let prevCode = StudyProgress.courseStageOrder[max(0, idx - 1)]
        let prereq = prerequisiteStage(for: roadmap.code)

        return VStack(alignment: .leading, spacing: 12) {
            StudyCard(highlighted: true, padding: 16, spacing: 10) {
                HStack {
                    Label("CEFR \(roadmap.code) · \(roadmap.name)", systemImage: "lock.fill")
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

                if let prereq {
                    let done = progress.completedLessonCount(in: prereq)
                    let total = prereq.allLessons.count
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
                Text("阶段跃迁：\(roadmap.stepGoal)")
                    .font(.subheadline)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)
                Text("阶段结业任务：\(roadmap.exitTask)")
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if prereq != nil {
                Button {
                    examTargetCode = roadmap.code
                } label: {
                    Label("参加 \(prevCode) 跳级考核，解锁 \(roadmap.code)", systemImage: "checkmark.shield.fill")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
            }

            if let current = progress.currentCourseStage(in: content.courses) {
                Button {
                    selectedCode = current.code
                } label: {
                    Label("返回 \(current.title) 继续学习", systemImage: "arrow.uturn.backward")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle())
            }

            if availableStage == nil {
                StudyNotice(
                    title: "\(roadmap.code) 课程内容即将上线",
                    symbol: "clock.badge.checkmark",
                    note: "通过跳级考核后可提前解锁 \(roadmap.code) 资格，内容上线后立即可学。"
                )
            }
        }
    }

    private func upcomingStageCard(_ roadmap: CourseStageRoadmap, isUnlocked: Bool) -> some View {
        VStack(alignment: .leading, spacing: 12) {
            StudyCard(highlighted: true, padding: 16, spacing: 10) {
                HStack {
                    Text("CEFR \(roadmap.code) · \(roadmap.name)")
                        .font(.headline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Spacer()
                    Text(isUnlocked ? "已解锁 · 待上线" : "即将上线")
                        .font(.caption2.weight(.bold))
                        .foregroundStyle(isUnlocked ? progress.theme.success : progress.theme.reminder)
                        .padding(.horizontal, 8)
                        .padding(.vertical, 4)
                        .background(isUnlocked ? progress.theme.successSurface : progress.theme.reminderSurface, in: Capsule())
                }
                Text("规划规模：\(roadmap.unitsCount) 单元 · \(roadmap.lessonsCount) 课")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                Text("阶段跃迁：\(roadmap.stepGoal)")
                    .font(.subheadline)
                    .foregroundStyle(progress.theme.ink)
                    .fixedSize(horizontal: false, vertical: true)
                Text("阶段结业任务：\(roadmap.exitTask)")
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
            }

            if let preA1 = content.courses.first {
                Button {
                    selectedCode = preA1.code
                    progress.activeCourseStageCode = preA1.code
                } label: {
                    Label("返回 \(preA1.title) 继续学习", systemImage: "arrow.uturn.backward")
                        .frame(maxWidth: .infinity)
                }
                .buttonStyle(StudyButtonStyle(prominent: true))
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
                            Text("下一节 · 单元 \(String(format: "%02d", recommended.unit.number)) 第 \(String(format: "%02d", recommended.lesson.number)) 课")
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
                    Text(showCapstoneDetails ? "收起结业角色卡与意外变化" : "展开结业角色卡与 \(stage.surprises.count) 段意外回应")
                        .font(.caption.weight(.semibold))
                    Spacer()
                    Image(systemName: showCapstoneDetails ? "chevron.up" : "chevron.down")
                        .font(.caption.weight(.bold))
                }
                .foregroundStyle(progress.theme.accent)
                .padding(.vertical, 6)
            }
            .buttonStyle(.plain)

            if showCapstoneDetails {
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

struct StudyCourseUnitView: View {
    private enum MaterialTab: String, Hashable {
        case first, second, both
    }

    @Environment(StudyProgress.self) private var progress
    @EnvironmentObject private var audio: StudyAudio
    let stage: StudyCourseStage
    let unit: StudyCourseUnit
    let content: StudyContent
    @State private var materialTab: MaterialTab = .first

    var body: some View {
        StudyPage {
            StudyCard(highlighted: true, padding: 14, spacing: 10) {
                HStack {
                    Text("\(stage.code) · 单元 \(String(format: "%02d", unit.number))")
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

            if unit.materialA != nil || unit.materialB != nil {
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
                    if (materialTab == .first || materialTab == .both), let matA = unit.materialA {
                        materialCard(matA)
                    }
                    if (materialTab == .second || materialTab == .both), let matB = unit.materialB {
                        materialCard(matB)
                    }
                }
            }

            if let literacyTip = unit.literacyTip {
                StudyNotice(title: "穿插识字练习", symbol: "character.textbox", note: literacyTip)
            }

            StudySectionTitle("本单元核心词（点按发音）")
            ScrollView(.horizontal, showsIndicators: false) {
                HStack(spacing: 8) {
                    ForEach(unit.coreWords) { item in
                        Button {
                            audio.speak(item.hebrew, rate: progress.speechRate)
                        } label: {
                            VStack(alignment: .leading, spacing: 3) {
                                HStack(spacing: 6) {
                                    HebrewText(text: item.hebrew, size: 20)
                                    Image(systemName: "speaker.wave.2")
                                        .font(.caption2)
                                        .foregroundStyle(progress.theme.accent)
                                }
                                Text("\(item.transliteration) · \(item.meaningZh)")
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
                                Text(lesson.speakingFocus)
                                    .font(.caption)
                                    .foregroundStyle(progress.theme.mutedInk)
                                    .lineLimit(2)
                                if let evaluation {
                                    Label(evaluation.title, systemImage: evaluation.symbol)
                                        .font(.caption2.weight(.semibold))
                                        .foregroundStyle(evaluation == .repractice ? progress.theme.error : progress.theme.success)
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
        .studyDetail("单元 \(String(format: "%02d", unit.number))", showsTabBar: false)
    }

    private func materialCard(_ material: StudyCourseMaterial) -> some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(material.title)
                    .font(.caption2.weight(.bold))
                    .foregroundStyle(progress.theme.accent)
                Spacer()
                PronunciationButton(hebrew: material.hebrew, iconOnly: true, minimumHitSize: 32)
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

        var title: String {
            switch self {
            case .warmup: "1. 热身"
            case .dialogue: "2. 对话"
            case .practice: "3. 验收"
            case .wrapup: "4. 结算"
            }
        }
    }

    private enum DialogueMode: String, Hashable {
        case blind, roleplay, full
    }

    @Environment(StudyProgress.self) private var progress
    @EnvironmentObject private var audio: StudyAudio
    @Environment(\.dismiss) private var dismiss

    let stage: StudyCourseStage
    let unit: StudyCourseUnit
    let lesson: StudyCourseLesson
    let content: StudyContent

    @State private var act: ClassroomAct = .warmup
    @State private var showNiqqud = true
    @State private var slowAudio = false
    @State private var dialogueMode: DialogueMode = .roleplay
    @State private var showingVariantDialogue = false
    @State private var revealedLineIndices: Set<Int> = []
    @State private var peekedHintIndices: Set<Int> = []
    @State private var selectedNoteLine: StudyCourseDialogueLine?
    @State private var pickedChallengeIndex: Int?
    @State private var showTransferReference = false

    private var effectiveRate: Double {
        slowAudio ? 0.68 : progress.speechRate
    }

    var body: some View {
        StudyPage {
            VStack(alignment: .leading, spacing: 8) {
                Text("\(stage.code) · 单元 \(String(format: "%02d", unit.number)) · 第 \(String(format: "%02d", lesson.number)) 课")
                    .font(.caption.weight(.semibold))
                    .foregroundStyle(progress.theme.accent)
                Text(lesson.title)
                    .font(.title3.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                StudySegments(
                    title: "课堂幕次",
                    options: ClassroomAct.allCases.map { ($0, $0.title) },
                    selection: $act,
                    compact: true
                )
            }

            switch act {
            case .warmup: warmupSection
            case .dialogue: dialogueSection
            case .practice: practiceSection
            case .wrapup: wrapupSection
            }
        }
        .studyDetail("第 \(String(format: "%02d", lesson.number)) 课", showsTabBar: false)
        .toolbar {
            ToolbarItemGroup(placement: .topBarTrailing) {
                Button {
                    showNiqqud.toggle()
                } label: {
                    Text(showNiqqud ? "●点" : "○点")
                        .font(.caption.weight(.bold))
                }
                .accessibilityLabel(showNiqqud ? "隐藏元音点" : "显示元音点")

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
            StudyActionBar {
                HStack(spacing: 10) {
                    Button {
                        if let prev = ClassroomAct(rawValue: act.rawValue - 1) {
                            act = prev
                        }
                    } label: {
                        Text("上一幕")
                            .frame(maxWidth: .infinity)
                    }
                    .buttonStyle(StudyButtonStyle())
                    .disabled(act == .warmup)

                    if let next = ClassroomAct(rawValue: act.rawValue + 1) {
                        Button {
                            act = next
                        } label: {
                            Label("下一幕", systemImage: "arrow.right")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: true))
                    } else {
                        Button {
                            dismiss()
                        } label: {
                            Label("完成下课", systemImage: "checkmark.circle.fill")
                                .frame(maxWidth: .infinity)
                        }
                        .buttonStyle(StudyButtonStyle(prominent: true))
                    }
                }
            }
        }
        .sheet(item: $selectedNoteLine) { line in
            NavigationStack {
                StudyPage {
                    StudyCard(highlighted: true, padding: 14, spacing: 10) {
                        HebrewText(text: showNiqqud ? line.hebrew : line.unpointed, size: 24)
                            .frame(maxWidth: .infinity, alignment: .trailing)
                        if let tr = line.transliteration {
                            Text(tr)
                                .font(.caption)
                                .foregroundStyle(progress.theme.mutedInk)
                        }
                        Text(line.meaningZh)
                            .font(.subheadline.weight(.medium))
                            .foregroundStyle(progress.theme.ink)
                        PronunciationButton(hebrew: line.hebrew, rate: effectiveRate, title: "播放此句", prominent: true)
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
                        Button("完成") { selectedNoteLine = nil }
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
            StudyHeroCard {
                Text("场景与角色")
                    .font(.caption.weight(.bold))
                    .foregroundStyle(Color.white.opacity(0.84))
                Text(lesson.scenario)
                    .font(.subheadline.weight(.semibold))
                    .foregroundStyle(Color.white)
                    .fixedSize(horizontal: false, vertical: true)
                Text("开口重点：\(lesson.speakingFocus)")
                    .font(.caption)
                    .foregroundStyle(Color.white.opacity(0.9))
                    .fixedSize(horizontal: false, vertical: true)
            }

            StudyCard(padding: 14, spacing: 10) {
                Label("第一遍带着问题听", systemImage: "headphones")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                Text(lesson.listenQuestion)
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)
                let combined = lesson.dialogue.map(\.hebrew).joined(separator: " ")
                PronunciationButton(hebrew: combined, rate: effectiveRate, title: "播放整段示范对话", prominent: true)
            }

            vocabTierCard(title: "本课要会用（主动输出）", tint: progress.theme.accent, items: lesson.activeVocab)
            vocabTierCard(title: "听读时能认出（理解输入）", tint: progress.theme.learningAction, items: lesson.receptiveVocab)
            vocabTierCard(title: "从以前带回来（旧词复现）", tint: progress.theme.reminder, items: lesson.recycledVocab)

            if let tip = lesson.coachingTip {
                StudyNotice(title: "带练建议", symbol: "lightbulb", note: tip, reminder: true)
            }
        }
    }

    @ViewBuilder
    private func vocabTierCard(title: String, tint: Color, items: [StudyCourseWordItem]) -> some View {
        if !items.isEmpty {
            StudyCard(padding: 12, spacing: 8) {
                HStack(spacing: 6) {
                    Circle().fill(tint).frame(width: 8, height: 8)
                    Text(title)
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                }
                ForEach(items) { item in
                    Button {
                        audio.speak(item.hebrew, rate: effectiveRate)
                    } label: {
                        HStack(spacing: 10) {
                            VStack(alignment: .leading, spacing: 2) {
                                HStack(spacing: 6) {
                                    HebrewText(text: showNiqqud ? item.hebrew : item.unpointed, size: 19)
                                    Text(item.transliteration)
                                        .font(.caption2)
                                        .foregroundStyle(progress.theme.mutedInk)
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
                }
            }
        }
    }

    // MARK: - Act 2: Interactive Dialogue Theater
    private var dialogueSection: some View {
        let activeLines = (showingVariantDialogue ? lesson.variantDialogue : nil) ?? lesson.dialogue
        return VStack(alignment: .leading, spacing: 12) {
            if let variant = lesson.variantDialogue, !variant.isEmpty {
                StudySegments(
                    title: "选择对话",
                    options: [(false, "对话一 · 基础"), (true, "对话二 · 变式")],
                    selection: $showingVariantDialogue,
                    compact: true
                )
                .onChange(of: showingVariantDialogue) { _, _ in
                    revealedLineIndices.removeAll()
                    peekedHintIndices.removeAll()
                }
                if showingVariantDialogue, let variantTitle = lesson.variantDialogueTitle {
                    StudyNotice(title: "变化情境", symbol: "arrow.triangle.branch", note: variantTitle, reminder: true)
                }
            }

            StudySegments(
                title: "对话模式",
                options: [
                    (.blind, "盲听抓意"),
                    (.roleplay, "遮行演练"),
                    (.full, "双语精读"),
                ],
                selection: $dialogueMode,
                compact: true
            )
            .onChange(of: dialogueMode) { _, _ in
                revealedLineIndices.removeAll()
                peekedHintIndices.removeAll()
            }

            Text(dialogueModeHint)
                .font(.caption)
                .foregroundStyle(progress.theme.mutedInk)
                .padding(.horizontal, 4)

            ForEach(Array(activeLines.enumerated()), id: \.offset) { idx, line in
                dialogueBubble(index: idx, line: line)
            }
        }
    }

    private var dialogueModeHint: String {
        switch dialogueMode {
        case .blind: "盲听模式：先不看原文与中文，逐句播放抓出核心信息，再点「揭开核对」。"
        case .roleplay: "独学遮行法：自动遮住你的台词！看到上一句就先开口说，卡住可「偷看首词」，再「揭开核对」。"
        case .full: "全文对照：完整展示希伯来原文、音译与中文，点击小喇叭可逐句跟读。"
        }
    }

    private func dialogueBubble(index: Int, line: StudyCourseDialogueLine) -> some View {
        let isRevealed = dialogueMode == .full
            || (dialogueMode == .roleplay && !line.isLearner)
            || revealedLineIndices.contains(index)
        let isPeeked = peekedHintIndices.contains(index)

        return VStack(alignment: line.isLearner ? .trailing : .leading, spacing: 4) {
            Text(line.speaker)
                .font(.caption2.weight(.semibold))
                .foregroundStyle(progress.theme.mutedInk)
                .padding(.horizontal, 4)

            VStack(alignment: .leading, spacing: 8) {
                if isRevealed {
                    HStack(alignment: .top, spacing: 8) {
                        HebrewText(text: showNiqqud ? line.hebrew : line.unpointed, size: 20)
                            .frame(maxWidth: .infinity, alignment: .trailing)
                        PronunciationButton(hebrew: line.hebrew, iconOnly: true, rate: effectiveRate, minimumHitSize: 36)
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
                                selectedNoteLine = line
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
                } else {
                    Text(dialogueMode == .blind ? "盲听此句（原文已遮盖）" : "轮到你开口说这一句")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    if isPeeked, let hint = line.hint {
                        HebrewText(text: hint, size: 18)
                            .padding(.horizontal, 10)
                            .padding(.vertical, 6)
                            .background(progress.theme.cardSurface, in: RoundedRectangle(cornerRadius: 10, style: .continuous))
                    }
                    HStack(spacing: 8) {
                        Button {
                            audio.speak(line.hebrew, rate: effectiveRate)
                        } label: {
                            Label(dialogueMode == .blind ? "听原音" : "听示范", systemImage: "speaker.wave.2.fill")
                                .font(.caption2.weight(.bold))
                                .foregroundStyle(Color.white)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(progress.theme.primaryButton, in: Capsule())
                        }
                        .buttonStyle(.plain)

                        if dialogueMode == .roleplay, line.hint != nil, !isPeeked {
                            Button {
                                peekedHintIndices.insert(index)
                            } label: {
                                Text("偷看首词")
                                    .font(.caption2.weight(.bold))
                                    .foregroundStyle(progress.theme.accent)
                                    .padding(.horizontal, 10)
                                    .padding(.vertical, 6)
                                    .background(progress.theme.cardSurface, in: Capsule())
                            }
                            .buttonStyle(.plain)
                        }

                        Button {
                            revealedLineIndices.insert(index)
                        } label: {
                            Text("揭开核对")
                                .font(.caption2.weight(.bold))
                                .foregroundStyle(progress.theme.ink)
                                .padding(.horizontal, 10)
                                .padding(.vertical, 6)
                                .background(progress.theme.cardSurface, in: Capsule())
                        }
                        .buttonStyle(.plain)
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

                ForEach(Array(lesson.challengeOptions.enumerated()), id: \.offset) { idx, option in
                    let isPicked = pickedChallengeIndex == idx
                    Button {
                        pickedChallengeIndex = idx
                        audio.playFeedback(option.isCorrect ? .correct : .wrong)
                        audio.speak(option.hebrew, rate: effectiveRate)
                    } label: {
                        VStack(alignment: .leading, spacing: 4) {
                            HebrewText(text: option.hebrew, size: 19)
                                .frame(maxWidth: .infinity, alignment: .trailing)
                            if isPicked {
                                Text((option.isCorrect ? "✓ 准确回应：" : "× 再想想：") + option.meaningZh)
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

            StudyCard(highlighted: true, padding: 14, spacing: 10) {
                HStack {
                    Text("阶段 2 · 换条件独立演练")
                        .font(.caption.weight(.bold))
                        .foregroundStyle(progress.theme.accent)
                    Spacer()
                    Button {
                        withAnimation(.spring(response: 0.28, dampingFraction: 0.8)) {
                            showTransferReference.toggle()
                        }
                    } label: {
                        Text(showTransferReference ? "收起参考" : "查看参考")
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
        let saved = progress.courseEvaluation(for: lesson.id)
        return VStack(alignment: .leading, spacing: 12) {
            StudyCard(padding: 14, spacing: 10) {
                Text("记录本课表现并安排复习")
                    .font(.subheadline.weight(.bold))
                    .foregroundStyle(progress.theme.ink)
                Text("按照《课程总纲》三档评价记录本课实际完成情况，主动词汇会自动同步到「今日到期复习（SM-2）」。")
                    .font(.caption)
                    .foregroundStyle(progress.theme.mutedInk)
                    .fixedSize(horizontal: false, vertical: true)

                ForEach(CourseLessonEvaluation.allCases) { evaluation in
                    let isSelected = saved == evaluation
                    Button {
                        progress.setCourseEvaluation(evaluation, for: lesson)
                        audio.playFeedback(.correct)
                    } label: {
                        HStack(alignment: .top, spacing: 10) {
                            Image(systemName: evaluation.symbol)
                                .font(.body)
                                .foregroundStyle(tint(for: evaluation))
                            VStack(alignment: .leading, spacing: 2) {
                                Text(evaluation.title)
                                    .font(.subheadline.weight(.bold))
                                    .foregroundStyle(progress.theme.ink)
                                Text(evaluation.subtitle)
                                    .font(.caption)
                                    .foregroundStyle(progress.theme.mutedInk)
                                    .fixedSize(horizontal: false, vertical: true)
                            }
                            Spacer(minLength: 0)
                            if isSelected {
                                Image(systemName: "checkmark.circle.fill")
                                    .foregroundStyle(tint(for: evaluation))
                            }
                        }
                        .padding(12)
                        .frame(maxWidth: .infinity, alignment: .leading)
                        .background(
                            isSelected ? surface(for: evaluation) : progress.theme.insetSurface,
                            in: RoundedRectangle(cornerRadius: 14, style: .continuous)
                        )
                        .overlay {
                            RoundedRectangle(cornerRadius: 14, style: .continuous)
                                .strokeBorder(isSelected ? tint(for: evaluation) : .clear, lineWidth: 1.5)
                        }
                    }
                    .buttonStyle(.plain)
                }
            }

            if let saved {
                StudyNotice(
                    title: "已记录：\(saved.title)",
                    symbol: "checkmark.seal.fill",
                    note: "本课关联的主动词汇已同步进入 SM-2 间隔复习队列。"
                )
            }
        }
    }

    private func tint(for evaluation: CourseLessonEvaluation) -> Color {
        switch evaluation {
        case .independent: progress.theme.success
        case .hinted: progress.theme.reminder
        case .repractice: progress.theme.error
        }
    }

    private func surface(for evaluation: CourseLessonEvaluation) -> Color {
        switch evaluation {
        case .independent: progress.theme.successSurface
        case .hinted: progress.theme.reminderSurface
        case .repractice: progress.theme.errorSurface
        }
    }
}

private struct StudyCourseSkipExamView: View {
    private struct ExamQuestion: Identifiable {
        let id: String
        let unitTitle: String
        let prompt: String
        let options: [StudyCourseChallengeOption]
    }

    @Environment(StudyProgress.self) private var progress
    @EnvironmentObject private var audio: StudyAudio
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
        StudyPage {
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

                        ForEach(Array(q.options.enumerated()), id: \.offset) { idx, opt in
                            let isPicked = selectedOptionIndex == idx
                            let revealed = selectedOptionIndex != nil
                            Button {
                                guard selectedOptionIndex == nil else { return }
                                selectedOptionIndex = idx
                                if opt.isCorrect { correctCount += 1 }
                                audio.playFeedback(opt.isCorrect ? .correct : .wrong)
                                audio.speak(opt.hebrew, rate: progress.speechRate)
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
                            Text(currentIndex + 1 < questions.count ? "下一题" : "查看考核结果")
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
                Button("关闭") { onFinish() }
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
                    Text(passed ? "考核通过！已解锁 \(targetCode)" : "暂未通过跳级考核")
                        .font(.headline.weight(.bold))
                        .foregroundStyle(progress.theme.ink)
                    Text("本次答对 \(correctCount) / \(questions.count) 题（通过线：\(requiredCorrectCount) 题）")
                        .font(.caption)
                        .foregroundStyle(progress.theme.mutedInk)
                }
            }
            Text(passed
                 ? "你已掌握 \(prerequisiteStage.code) 核心交际表达，\(targetCode) 阶段已为你解锁。"
                 : "建议先复习 \(prerequisiteStage.code) 的薄弱单元，准备好后随时可以重新参加考核。")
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
                unitTitle: "单元 \(String(format: "%02d", unit.number)) · \(unit.title)",
                prompt: lesson.challengePrompt,
                options: lesson.challengeOptions.shuffled()
            )
        }
        return Array(perUnit.shuffled().prefix(6))
    }
}
