import Foundation
import Observation

enum StudySyncMerger {
    static let itemVersionsKey = "alef.sync.itemVersions.v1"
    private typealias ItemVersions = [String: [String: Int64]]
    private static let reviewKeys: [(String, String?)] = [
        ("alef.wordSrs.v1", "alef.wordMastery.v1"),
        (StudyProgress.letterScheduleKey, "alef.mastery.v1"),
        (StudyProgress.expressionScheduleKey, nil)
    ]
    private static let favoriteKeys = ["alef.favoriteWords.v1", "alef.native.phraseFavorites.v1"]

    private static let appearanceKeys = [StudyProgress.appearanceKey, StudyProgress.themeKey, StudyProgress.dayThemeKey]
    private static let selectionVersionItem = "selection"
    private static let dailyPackKey = StudyProgress.dailyVocabularyPackKey
    private static let courseEvaluationsKey = StudyProgress.courseEvaluationsKey
    private static let unlockedCourseStagesKey = StudyProgress.unlockedCourseStagesKey

    static func stampChanges(from old: [String: Data], to updated: inout [String: Data], at timestamp: Int64,
                             changedReviewIDs: [String: Set<String>] = [:]) {
        var versions = decode(ItemVersions.self, from: old[itemVersionsKey]) ?? [:]
        for (scheduleKey, masteryKey) in reviewKeys {
            if let changed = changedReviewIDs[scheduleKey] {
                for id in changed { versions[scheduleKey, default: [:]][id] = timestamp }
                continue
            }
            let masteryChanged = masteryKey.map { old[$0] != updated[$0] } ?? false
            guard old[scheduleKey] != updated[scheduleKey] || masteryChanged else { continue }
            let oldSchedules = decode([String: ReviewSchedule].self, from: old[scheduleKey]) ?? [:]
            let newSchedules = decode([String: ReviewSchedule].self, from: updated[scheduleKey]) ?? [:]
            let oldMastery = decode([String: Mastery].self, from: masteryKey.flatMap { old[$0] }) ?? [:]
            let newMastery = decode([String: Mastery].self, from: masteryKey.flatMap { updated[$0] }) ?? [:]
            let ids = Set(oldSchedules.keys).union(newSchedules.keys).union(oldMastery.keys).union(newMastery.keys)
            for id in ids where oldSchedules[id] != newSchedules[id] || oldMastery[id] != newMastery[id] {
                versions[scheduleKey, default: [:]][id] = timestamp
            }
        }
        for key in favoriteKeys {
            guard old[key] != updated[key] else { continue }
            let before = Set(decode([String].self, from: old[key]) ?? [])
            let after = Set(decode([String].self, from: updated[key]) ?? [])
            for id in before.symmetricDifference(after) {
                versions[key, default: [:]][id] = timestamp
            }
        }
        if appearanceKeys.contains(where: { old[$0] != updated[$0] }) {
            versions[StudyProgress.appearanceKey, default: [:]][selectionVersionItem] = timestamp
        }
        if old[dailyPackKey] != updated[dailyPackKey] {
            versions[dailyPackKey, default: [:]][selectionVersionItem] = timestamp
        }
        if old[courseEvaluationsKey] != updated[courseEvaluationsKey] {
            let oldEvaluations = decode([String: CourseLessonEvaluation].self, from: old[courseEvaluationsKey]) ?? [:]
            let newEvaluations = decode([String: CourseLessonEvaluation].self, from: updated[courseEvaluationsKey]) ?? [:]
            for id in Set(oldEvaluations.keys).union(newEvaluations.keys) where oldEvaluations[id] != newEvaluations[id] {
                versions[courseEvaluationsKey, default: [:]][id] = timestamp
            }
        }
        if !versions.isEmpty { updated[itemVersionsKey] = encode(versions) }
    }

    static func merge(local: [String: Data], remote: [String: Data],
                      localUpdatedAt: Int64, remoteUpdatedAt: Int64) -> [String: Data] {
        var result: [String: Data] = [:]
        let localVersions = decode(ItemVersions.self, from: local[itemVersionsKey]) ?? [:]
        let remoteVersions = decode(ItemVersions.self, from: remote[itemVersionsKey]) ?? [:]
        let versions = localVersions.merging(remoteVersions) { a, b in a.merging(b, uniquingKeysWith: max) }
        var remaining = Set(local.keys).union(remote.keys)
        remaining.remove(itemVersionsKey)
        if !versions.isEmpty { result[itemVersionsKey] = encode(versions) }

        let localVersion = localVersions[StudyProgress.appearanceKey]?[selectionVersionItem]
        let remoteVersion = remoteVersions[StudyProgress.appearanceKey]?[selectionVersionItem]
        let localHasAppearance = localVersion != nil || local[StudyProgress.appearanceKey] != nil || local[StudyProgress.themeKey] != nil
        let remoteHasAppearance = remoteVersion != nil || remote[StudyProgress.appearanceKey] != nil || remote[StudyProgress.themeKey] != nil
        if localHasAppearance || remoteHasAppearance {
            let useRemote: Bool
            switch (localHasAppearance, remoteHasAppearance) {
            case (false, true): useRemote = true
            case (true, false): useRemote = false
            default:
                if localVersion != remoteVersion {
                    useRemote = (remoteVersion ?? -1) > (localVersion ?? -1)
                } else {
                    useRemote = remoteUpdatedAt > localUpdatedAt
                }
            }
            let appearance = useRemote ? remote : local
            // Legacy documents omit the override for manual themes. Keep that absence as part of the selection.
            for key in appearanceKeys {
                remaining.remove(key)
                result[key] = appearance[key]
            }
        }

        for (scheduleKey, masteryKey) in reviewKeys {
            remaining.remove(scheduleKey)
            if let masteryKey { remaining.remove(masteryKey) }
            let localSchedules = decode([String: ReviewSchedule].self, from: local[scheduleKey]) ?? [:]
            let remoteSchedules = decode([String: ReviewSchedule].self, from: remote[scheduleKey]) ?? [:]
            let localMastery = decode([String: Mastery].self, from: masteryKey.flatMap { local[$0] }) ?? [:]
            let remoteMastery = decode([String: Mastery].self, from: masteryKey.flatMap { remote[$0] }) ?? [:]
            var schedules = localSchedules.merging(remoteSchedules) { a, b in
                preferRemoteSchedule(a, b, remotePreferOnTie: remoteUpdatedAt > localUpdatedAt) ? b : a
            }
            var mastery = localMastery.merging(remoteMastery) { a, b in masteryRank(b) > masteryRank(a) ? b : a }

            for id in Set(localSchedules.keys).intersection(remoteSchedules.keys) {
                if let a = localSchedules[id], let b = remoteSchedules[id],
                   let localLevel = localMastery[id], let remoteLevel = remoteMastery[id] {
                    mastery[id] = preferRemoteSchedule(a, b, remotePreferOnTie: remoteUpdatedAt > localUpdatedAt)
                        ? remoteLevel : localLevel
                }
            }
            for (id, _) in versions[scheduleKey] ?? [:] {
                let localVersion = localVersions[scheduleKey]?[id] ?? -1
                let remoteVersion = remoteVersions[scheduleKey]?[id] ?? -1
                if localVersion == remoteVersion, localSchedules[id] == remoteSchedules[id],
                   localMastery[id] == remoteMastery[id] { continue }
                let useRemote: Bool
                if localVersion != remoteVersion {
                    useRemote = remoteVersion > localVersion
                } else {
                    // Resolve edits made in the same millisecond consistently on both devices.
                    let a = reviewTieBreaker(localSchedules[id], localMastery[id])
                    let b = reviewTieBreaker(remoteSchedules[id], remoteMastery[id])
                    useRemote = a.lexicographicallyPrecedes(b)
                }
                schedules[id] = useRemote ? remoteSchedules[id] : localSchedules[id]
                mastery[id] = useRemote ? remoteMastery[id] : localMastery[id]
            }
            if local[scheduleKey] != nil || remote[scheduleKey] != nil || !schedules.isEmpty {
                result[scheduleKey] = encode(schedules)
            }
            if let masteryKey, local[masteryKey] != nil || remote[masteryKey] != nil || !mastery.isEmpty {
                result[masteryKey] = encode(mastery)
            }
        }

        for key in favoriteKeys {
            remaining.remove(key)
            guard local[key] != nil || remote[key] != nil else { continue }
            let a = decode([String].self, from: local[key]) ?? []
            let b = decode([String].self, from: remote[key]) ?? []
            let localSet = Set(a)
            let remoteSet = Set(b)
            var seen = Set<String>()
            let merged = (a + b).filter { id in
                guard seen.insert(id).inserted else { return false }
                let localVersion = localVersions[key]?[id] ?? -1
                let remoteVersion = remoteVersions[key]?[id] ?? -1
                if localVersion > remoteVersion { return localSet.contains(id) }
                if remoteVersion > localVersion { return remoteSet.contains(id) }
                return localVersion < 0 || (localSet.contains(id) && remoteSet.contains(id))
            }
            // Both devices must emit the same array even after concurrent additions.
            let timestamps = versions[key] ?? [:]
            result[key] = encode(merged.sorted { (timestamps[$0] ?? -1, $0) < (timestamps[$1] ?? -1, $1) })
        }

        let dailyPlanKey = DailyVocabularyPlan.storageKey
        remaining.remove(dailyPackKey)
        remaining.remove(dailyPlanKey)
        let localDailyPack = decode(String.self, from: local[dailyPackKey])
        let remoteDailyPack = decode(String.self, from: remote[dailyPackKey])
        let localPackVersion = localVersions[dailyPackKey]?[selectionVersionItem]
        let remotePackVersion = remoteVersions[dailyPackKey]?[selectionVersionItem]
        let useRemotePack: Bool
        switch (localDailyPack, remoteDailyPack) {
        case (nil, _?): useRemotePack = true
        case let (a?, b?):
            if localPackVersion != remotePackVersion {
                useRemotePack = (remotePackVersion ?? -1) > (localPackVersion ?? -1)
            } else {
                useRemotePack = (remoteUpdatedAt, b) > (localUpdatedAt, a)
            }
        default: useRemotePack = false
        }
        let selectedPack = useRemotePack ? remoteDailyPack : localDailyPack
        if let selectedPack { result[dailyPackKey] = encode(selectedPack) }
        let localPlan = decode(DailyVocabularyPlan.self, from: local[dailyPlanKey]).flatMap { $0.isValid ? $0 : nil }
        let remotePlan = decode(DailyVocabularyPlan.self, from: remote[dailyPlanKey]).flatMap { $0.isValid ? $0 : nil }
        if let a = localPlan, let b = remotePlan {
            let useRemotePlan: Bool
            if a.day != b.day {
                useRemotePlan = b.day > a.day
            } else if localUpdatedAt != remoteUpdatedAt {
                useRemotePlan = remoteUpdatedAt > localUpdatedAt
            } else {
                useRemotePlan = canonicalJSON(local[dailyPlanKey] ?? Data())
                    .lexicographicallyPrecedes(canonicalJSON(remote[dailyPlanKey] ?? Data()))
            }
            let preferred = useRemotePlan ? b : a
            let other = useRemotePlan ? a : b
            let selectionPlan = localDailyPack == remoteDailyPack ? preferred : (useRemotePack ? b : a)
            result[dailyPlanKey] = encode(mergeDailyPlans(preferred, other, selectionPlan: selectionPlan,
                                                        selectedPack: selectedPack))
        } else if var plan = localPlan ?? remotePlan {
            let sourcePack = localPlan == nil ? remoteDailyPack : localDailyPack
            if sourcePack != selectedPack || selectedPack == "" {
                plan.groups.removeAll { !$0.hasStarted }
            }
            result[dailyPlanKey] = encode(plan)
        }

        remaining.remove(courseEvaluationsKey)
        if local[courseEvaluationsKey] != nil || remote[courseEvaluationsKey] != nil {
            let localEvaluations = decode([String: CourseLessonEvaluation].self, from: local[courseEvaluationsKey]) ?? [:]
            let remoteEvaluations = decode([String: CourseLessonEvaluation].self, from: remote[courseEvaluationsKey]) ?? [:]
            var evaluations = localEvaluations.merging(remoteEvaluations) { a, b in
                let ra = courseEvaluationRank(a)
                let rb = courseEvaluationRank(b)
                return ra != rb ? (rb > ra ? b : a) : (remoteUpdatedAt > localUpdatedAt ? b : a)
            }
            for (id, _) in versions[courseEvaluationsKey] ?? [:] {
                let localVer = localVersions[courseEvaluationsKey]?[id] ?? -1
                let remoteVer = remoteVersions[courseEvaluationsKey]?[id] ?? -1
                let useRemote: Bool
                if localVer != remoteVer {
                    useRemote = remoteVer > localVer
                } else {
                    let ra = localEvaluations[id].map(courseEvaluationRank) ?? 0
                    let rb = remoteEvaluations[id].map(courseEvaluationRank) ?? 0
                    useRemote = ra != rb ? rb > ra : (localEvaluations[id]?.rawValue ?? "") < (remoteEvaluations[id]?.rawValue ?? "")
                }
                evaluations[id] = useRemote ? remoteEvaluations[id] : localEvaluations[id]
            }
            result[courseEvaluationsKey] = encode(evaluations)
        }

        remaining.remove(unlockedCourseStagesKey)
        if local[unlockedCourseStagesKey] != nil || remote[unlockedCourseStagesKey] != nil {
            let a = decode([String].self, from: local[unlockedCourseStagesKey]) ?? []
            let b = decode([String].self, from: remote[unlockedCourseStagesKey]) ?? []
            result[unlockedCourseStagesKey] = encode(Array(Set(a).union(b)).sorted())
        }

        for key in remaining {
            if let a = local[key], let b = remote[key] {
                result[key] = mergeEntry(key: key, local: a, remote: b,
                                         localUpdatedAt: localUpdatedAt, remoteUpdatedAt: remoteUpdatedAt)
            } else {
                result[key] = local[key] ?? remote[key]
            }
        }
        return result
    }

    private static func reviewTieBreaker(_ schedule: ReviewSchedule?, _ mastery: Mastery?) -> Data {
        let encoder = JSONEncoder()
        encoder.outputFormatting = [.sortedKeys]
        return ((try? encoder.encode(schedule)) ?? Data()) + ((try? encoder.encode(mastery)) ?? Data())
    }

    struct PreparedSync: Sendable {
        let entries: [String: Data]
        let updatedAt: Int64
        let localChanged: Bool
        let upload: Data?
    }

    // Pure snapshot work. The caller rechecks the local revision and folder
    // generation after awaiting it, before either side can be modified.
    static func prepare(local: [String: Data], localTime: Int64, remoteData: Data,
                        redirects: [String: String], now: Date) throws -> PreparedSync {
        let remote = try StudyProgress.readSyncDocument(remoteData)
        let base = max(localTime, remote.updatedAt)
        if canonicalEqual(local, remote.entries) {
            return PreparedSync(entries: local, updatedAt: base, localChanged: false, upload: nil)
        }
        let incoming = StudyProgress.normalizedWordIDs(in: remote.entries, redirects: redirects)
        let merged = local.isEmpty ? incoming :
            merge(local: local, remote: incoming, localUpdatedAt: localTime, remoteUpdatedAt: remote.updatedAt)
        // JSON dictionary ordering can change during a merge. Preserve the
        // local bytes for unchanged keys so only relevant views are invalidated.
        var entries = merged
        for (key, value) in merged {
            if let current = local[key], current != value, equalEntry(key, current, value) {
                entries[key] = current
            }
        }
        let localChanged = local != entries
        let remoteChanged = !canonicalEqual(remote.entries, merged)
        let timestamp = localChanged && remoteChanged ? max(base, Int64(now.timeIntervalSince1970 * 1_000)) : base
        let upload = remoteChanged ? try StudyProgress.makeSyncDocument(entries: merged, updatedAt: timestamp) : nil
        return PreparedSync(entries: entries, updatedAt: timestamp, localChanged: localChanged, upload: upload)
    }

    static func canonicalEqual(_ lhs: [String: Data], _ rhs: [String: Data]) -> Bool {
        guard Set(lhs.keys) == Set(rhs.keys) else { return false }
        return lhs.keys.allSatisfy { key in
            guard let a = lhs[key], let b = rhs[key] else { return false }
            return equalEntry(key, a, b)
        }
    }

    private static func equalEntry(_ key: String, _ a: Data, _ b: Data) -> Bool {
        if a == b { return true }
        // Avoid reserializing thousands of review objects with sorted keys.
        switch key {
        case "alef.wordSrs.v1", StudyProgress.letterScheduleKey, StudyProgress.expressionScheduleKey:
            if let left = decode([String: ReviewSchedule].self, from: a),
               let right = decode([String: ReviewSchedule].self, from: b) { return left == right }
        case "alef.wordMastery.v1", "alef.mastery.v1":
            if let left = decode([String: Mastery].self, from: a),
               let right = decode([String: Mastery].self, from: b) { return left == right }
        case itemVersionsKey:
            if let left = decode(ItemVersions.self, from: a),
               let right = decode(ItemVersions.self, from: b) { return left == right }
        default: break
        }
        return canonicalJSON(a) == canonicalJSON(b)
    }

    private static func mergeEntry(key: String, local lData: Data, remote rData: Data,
                                   localUpdatedAt: Int64, remoteUpdatedAt: Int64) -> Data {
        switch key {
        case "alef.studyStats.v1":
            guard let l = decode(StudyStatistics.self, from: lData),
                  let r = decode(StudyStatistics.self, from: rData) else {
                return remoteUpdatedAt > localUpdatedAt ? rData : lData
            }
            return encode(l.merged(with: r)) ?? (remoteUpdatedAt > localUpdatedAt ? rData : lData)

        default:
            return remoteUpdatedAt > localUpdatedAt ? rData : lData
        }
    }

    private static func preferRemoteSchedule(_ a: ReviewSchedule, _ b: ReviewSchedule, remotePreferOnTie: Bool) -> Bool {
        // Older documents have no per-item version. Infer when the schedule was set.
        let aEdited = a.lastChangeDate
        let bEdited = b.lastChangeDate
        if aEdited != bEdited { return bEdited > aEdited }
        if a.repetitions != b.repetitions { return b.repetitions > a.repetitions }
        if a.lapses != b.lapses { return b.lapses > a.lapses }
        return remotePreferOnTie
    }

    private static func masteryRank(_ mastery: Mastery) -> Int {
        switch mastery {
        case .unlearned: 0
        case .learning: 1
        case .mastered: 2
        }
    }

    private static func courseEvaluationRank(_ evaluation: CourseLessonEvaluation) -> Int {
        switch evaluation {
        case .repractice: 1
        case .hinted: 2
        case .independent: 3
        }
    }

    private static func mergeDailyPlans(_ preferred: DailyVocabularyPlan, _ other: DailyVocabularyPlan,
                                        selectionPlan: DailyVocabularyPlan, selectedPack: String?) -> DailyVocabularyPlan {
        var plan = preferred
        let sameDay = preferred.day == other.day
        let completed = (preferred.completedThrough ?? [:])
            .merging(other.completionHistory(before: plan.day) ?? [:], uniquingKeysWith: max)
        plan.completedThrough = completed.isEmpty ? nil : completed
        var started: [(group: DailyVocabularyGroup, origin: String)] = []
        for source in [preferred, other] {
            for group in source.groups where group.hasStarted {
                if source.day < plan.day && group.isComplete { continue }
                let origin = source.carriedFrom?[group.id] ?? source.day
                let attempt = DailyVocabularyPlan.Completion(day: origin, round: group.roundCount)
                let kept = group.wordIds.indices.filter { index in
                    guard !group.isComplete, let stamp = completed[group.wordIds[index]] else { return true }
                    return stamp < attempt
                }
                if let remaining = group.keeping(kept) { started.append((remaining, origin)) }
            }
        }
        let retained = DailyVocabularyGroup.nonOverlapping(started.map(\.group))
        let unopened = selectionPlan.day == plan.day && selectedPack != ""
            ? selectionPlan.groups.filter { !$0.hasStarted } : []
        var assigned = Set<String>()
        var winners: [DailyVocabularyGroup] = []
        var origins: [String: String] = [:]
        // A fragment with no work left is eligible for normal new-word selection.
        for (source, group) in retained where group.hasStarted {
            guard winners.count < DailyVocabularyPlan.maxGroupsPerDay else { break }
            assigned.formUnion(group.wordIds)
            winners.append(group)
            let origin = started[source].origin
            if origin < plan.day, !group.isComplete {
                origins[group.id] = origin
            }
        }
        plan.carriedFrom = origins.isEmpty ? nil : origins
        // When an older in-progress group is carried over it occupies one of
        // today's slots. Preserve any extra groups explicitly added today.
        let limit = sameDay ? DailyVocabularyPlan.maxGroupsPerDay : max(plan.groupsPerDay, preferred.groups.count)
        for group in unopened where winners.count < limit {
            guard assigned.isDisjoint(with: group.wordIds) else { continue }
            assigned.formUnion(group.wordIds)
            winners.append(group)
        }
        plan.groups = winners
        return plan
    }

    private static func decode<T: Decodable>(_ type: T.Type, from data: Data?) -> T? {
        guard let data else { return nil }
        return try? JSONDecoder().decode(T.self, from: data)
    }

    private static func encode<T: Encodable>(_ value: T) -> Data? {
        try? JSONEncoder().encode(value)
    }

    private static func canonicalJSON(_ data: Data) -> Data {
        do {
            let value = try JSONSerialization.jsonObject(with: data, options: .fragmentsAllowed)
            return try JSONSerialization.data(withJSONObject: value, options: [.fragmentsAllowed, .sortedKeys])
        } catch {
            return data
        }
    }
}

enum StudySyncFolderConflict: Error {
    case changed
}

protocol StudySyncFolderStorage {
    func read(bookmarkData: Data, fileName: String) async throws -> (data: Data?, refreshedBookmark: Data?)
    func write(_ data: Data, replacing expected: Data?, bookmarkData: Data, fileName: String) async throws -> Data?
}

struct CoordinatedFolderStorage: StudySyncFolderStorage {
    func read(bookmarkData: Data, fileName: String) async throws -> (data: Data?, refreshedBookmark: Data?) {
        try await Task.detached(priority: .utility) {
            var isStale = false
            let folderURL = try URL(
                resolvingBookmarkData: bookmarkData,
                options: [],
                relativeTo: nil,
                bookmarkDataIsStale: &isStale
            )
            let accessed = folderURL.startAccessingSecurityScopedResource()
            defer { if accessed { folderURL.stopAccessingSecurityScopedResource() } }

            let refreshed = isStale
                ? (try? folderURL.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil))
                : nil

            let fileURL = folderURL.appendingPathComponent(fileName, isDirectory: false)
            let coordinator = NSFileCoordinator(filePresenter: nil)
            var coordError: NSError?
            var readData: Data?
            var readError: Error?

            coordinator.coordinate(readingItemAt: fileURL, options: [], error: &coordError) { targetURL in
                do {
                    readData = try Self.readIfPresent(targetURL)
                } catch {
                    readError = error
                }
            }

            if let coordError { throw coordError }
            if let readError { throw readError }
            return (readData, refreshed)
        }.value
    }

    func write(_ data: Data, replacing expected: Data?, bookmarkData: Data, fileName: String) async throws -> Data? {
        try await Task.detached(priority: .utility) {
            var isStale = false
            let folderURL = try URL(
                resolvingBookmarkData: bookmarkData,
                options: [],
                relativeTo: nil,
                bookmarkDataIsStale: &isStale
            )
            let accessed = folderURL.startAccessingSecurityScopedResource()
            defer { if accessed { folderURL.stopAccessingSecurityScopedResource() } }

            let refreshed = isStale
                ? (try? folderURL.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil))
                : nil

            let fileURL = folderURL.appendingPathComponent(fileName, isDirectory: false)
            let coordinator = NSFileCoordinator(filePresenter: nil)
            var coordError: NSError?
            var writeError: Error?

            coordinator.coordinate(writingItemAt: fileURL, options: .forReplacing, error: &coordError) { targetURL in
                do {
                    guard try Self.readIfPresent(targetURL) == expected else { throw StudySyncFolderConflict.changed }
                    try data.write(to: targetURL, options: .atomic)
                } catch {
                    writeError = error
                }
            }

            if let coordError { throw coordError }
            if let writeError { throw writeError }
            return refreshed
        }.value
    }

    private static func readIfPresent(_ url: URL) throws -> Data? {
        do {
            return try Data(contentsOf: url)
        } catch let error as CocoaError where error.code == .fileReadNoSuchFile || error.code == .fileNoSuchFile {
            return nil
        }
    }
}

@MainActor
@Observable
final class StudyFolderSyncManager {
    enum SyncState: Equatable {
        case unconfigured
        case idle
        case syncing
        case synced(Date)
        case failed(String)
    }

    static let syncFileName = "alef-sync.json"
    private static let bookmarkKey = "alef.sync.folderBookmark.v1"
    private static let folderNameKey = "alef.sync.folderName.v1"
    private static let lastSyncedAtKey = "alef.sync.lastSyncedAt.v1"

    private let defaults: UserDefaults
    private let storage: any StudySyncFolderStorage
    private var bookmarkData: Data?
    private var isSyncing = false
    private var folderGeneration = 0
    @ObservationIgnored private var lastSync: (local: [String: Data], remote: Data)?

    private(set) var folderName: String?
    private(set) var state: SyncState
    private(set) var lastSummary: String?

    var isConfigured: Bool { bookmarkData != nil }

    init(defaults: UserDefaults = .standard, storage: any StudySyncFolderStorage = CoordinatedFolderStorage()) {
        self.defaults = defaults
        self.storage = storage
        let savedBookmark = defaults.data(forKey: Self.bookmarkKey)
        bookmarkData = savedBookmark
        folderName = defaults.string(forKey: Self.folderNameKey)
        if savedBookmark != nil {
            let timestamp = (defaults.object(forKey: Self.lastSyncedAtKey) as? NSNumber)?.int64Value ?? 0
            state = timestamp > 0
                ? .synced(Date(timeIntervalSince1970: Double(timestamp) / 1_000))
                : .idle
        } else {
            state = .unconfigured
        }
    }

    func configureFolder(url: URL, progress: StudyProgress) async {
        let accessed = url.startAccessingSecurityScopedResource()
        defer { if accessed { url.stopAccessingSecurityScopedResource() } }

        do {
            let bookmark = try url.bookmarkData(
                options: .minimalBookmark,
                includingResourceValuesForKeys: nil,
                relativeTo: nil
            )
            let name = url.lastPathComponent.isEmpty ? studyL10n("同步文件夹") : url.lastPathComponent
            folderGeneration += 1
            lastSync = nil
            saveBookmark(bookmark, name: name)
            await sync(progress: progress, force: true)
        } catch {
            state = .failed(studyL10n("无法保存文件夹访问权限：%@", error.localizedDescription))
        }
    }

    func disconnect() {
        folderGeneration += 1
        lastSync = nil
        bookmarkData = nil
        folderName = nil
        lastSummary = nil
        state = .unconfigured
        defaults.removeObject(forKey: Self.bookmarkKey)
        defaults.removeObject(forKey: Self.folderNameKey)
        defaults.removeObject(forKey: Self.lastSyncedAtKey)
    }

    func sync(progress: StudyProgress, now: Date = .now, force: Bool = false) async {
        guard !isSyncing else { return }
        isSyncing = true
        defer { isSyncing = false }

        var conflictGeneration = folderGeneration
        var remoteConflicts = 0
        while let initialBookmark = bookmarkData {
            let generation = folderGeneration
            if conflictGeneration != generation {
                conflictGeneration = generation
                remoteConflicts = 0
            }
            state = .syncing
            do {
                let readResult = try await storage.read(bookmarkData: initialBookmark, fileName: Self.syncFileName)
                guard folderGeneration == generation else { continue }
                if let refreshed = readResult.refreshedBookmark {
                    saveBookmark(refreshed, name: folderName)
                }

                let activeBookmark = bookmarkData ?? initialBookmark
                let localRevision = progress.syncRevision
                let localSnapshot = progress.syncSnapshot()

                if let remoteData = readResult.data {
                    let prepared: StudySyncMerger.PreparedSync
                    if let lastSync, lastSync.local == localSnapshot, lastSync.remote == remoteData {
                        prepared = .init(entries: localSnapshot, updatedAt: progress.localUpdatedAt,
                                         localChanged: false, upload: nil)
                    } else {
                        let localTime = progress.localUpdatedAt
                        let redirects = progress.wordIDRedirects
                        do {
                            prepared = try await Task.detached(priority: .utility) {
                                try StudySyncMerger.prepare(local: localSnapshot, localTime: localTime,
                                                            remoteData: remoteData, redirects: redirects, now: now)
                            }.value
                        } catch {
                            guard folderGeneration == generation else { continue }
                            state = .failed(studyL10n("同步文件 %@ 格式无效，已保留本机数据。", Self.syncFileName))
                            return
                        }
                    }
                    guard folderGeneration == generation, progress.syncRevision == localRevision else { continue }
                    let localChanged = prepared.localChanged
                    let remoteChanged = prepared.upload != nil
                    progress.observeSyncTimestamp(prepared.updatedAt)
                    if let payload = prepared.upload {
                        let refreshed = try await storage.write(payload, replacing: remoteData, bookmarkData: activeBookmark,
                                                                fileName: Self.syncFileName)
                        guard folderGeneration == generation else { continue }
                        remoteConflicts = 0
                        if let refreshed {
                            saveBookmark(refreshed, name: folderName)
                        }
                    }

                    guard progress.syncRevision == localRevision else { continue }
                    if localChanged {
                        progress.applyNormalizedSync(prepared.entries, updatedAt: prepared.updatedAt, syncDate: now)
                    } else {
                        progress.markBackupExported(on: now)
                    }

                    lastSync = (progress.syncSnapshot(), prepared.upload ?? remoteData)
                    if localChanged && remoteChanged {
                        lastSummary = studyL10n("已双向合并本机与云端进度")
                    } else if localChanged {
                        lastSummary = studyL10n("已从同步文件夹恢复最新进度")
                    } else if remoteChanged {
                        lastSummary = studyL10n("已将本机进度同步到文件夹")
                    } else {
                        lastSummary = studyL10n("本机与同步文件夹已是最新")
                    }
                } else if !localSnapshot.isEmpty {
                    let timestamp = max(progress.localUpdatedAt, Int64(now.timeIntervalSince1970 * 1_000))
                    progress.observeSyncTimestamp(timestamp)
                    let payload = try await Task.detached(priority: .utility) {
                        try StudyProgress.makeSyncDocument(entries: localSnapshot, updatedAt: timestamp)
                    }.value
                    guard folderGeneration == generation, progress.syncRevision == localRevision else { continue }
                    let refreshed = try await storage.write(payload, replacing: nil, bookmarkData: activeBookmark,
                                                            fileName: Self.syncFileName)
                    guard folderGeneration == generation else { continue }
                    remoteConflicts = 0
                    if let refreshed {
                        saveBookmark(refreshed, name: folderName)
                    }
                    guard progress.syncRevision == localRevision else { continue }
                    progress.markBackupExported(on: now)
                    lastSync = (progress.syncSnapshot(), payload)
                    lastSummary = studyL10n("已创建并上传 %@", Self.syncFileName)
                } else if force {
                    lastSummary = studyL10n("已连接同步文件夹，开始学习后将自动同步")
                } else {
                    state = .idle
                    return
                }

                let syncedMs = Int64(now.timeIntervalSince1970 * 1_000)
                defaults.set(NSNumber(value: syncedMs), forKey: Self.lastSyncedAtKey)
                state = .synced(now)
                return
            } catch StudySyncFolderConflict.changed {
                guard folderGeneration == generation else { continue }
                remoteConflicts += 1
                if remoteConflicts >= 5 {
                    state = .failed(studyL10n("同步文件持续变化，请稍后再试。"))
                    return
                }
            } catch {
                guard folderGeneration == generation else { continue }
                state = .failed(studyL10n("同步失败：%@", error.localizedDescription))
                return
            }
        }
    }

    private func saveBookmark(_ data: Data, name: String?) {
        bookmarkData = data
        defaults.set(data, forKey: Self.bookmarkKey)
        if let name {
            folderName = name
            defaults.set(name, forKey: Self.folderNameKey)
        }
    }
}
