import Foundation
import Observation
import UserNotifications

struct ReminderPreferences: Codable, Equatable, Hashable {
    static let storageKey = "alef.native.reminders.v1"

    var enabled = false
    var hour = 20
    var minute = 0
    var onlyWhenDue = false

    var isValid: Bool {
        (0...23).contains(hour) && (0...59).contains(minute)
    }

    var timeText: String {
        String(format: "%02d:%02d", hour, minute)
    }

    func date(on reference: Date = .now, calendar: Calendar = .current) -> Date {
        var components = calendar.dateComponents([.year, .month, .day], from: reference)
        components.hour = hour
        components.minute = minute
        components.second = 0
        return calendar.date(from: components) ?? reference
    }

    mutating func setTime(from date: Date, calendar: Calendar = .current) {
        let components = calendar.dateComponents([.hour, .minute], from: date)
        hour = components.hour ?? 20
        minute = components.minute ?? 0
    }
}

struct StudyReminderReviews: Equatable {
    let wordDates: [Date]
    let letterDates: [Date]
    var expressionDates: [Date] = []

    var earliest: Date? {
        [wordDates.min(), letterDates.min(), expressionDates.min()].compactMap { $0 }.min()
    }

    func counts(dueAt date: Date) -> (words: Int, letters: Int, expressions: Int) {
        (wordDates.filter { $0 <= date }.count, letterDates.filter { $0 <= date }.count,
         expressionDates.filter { $0 <= date }.count)
    }
}

protocol StudyNotificationCenter {
    func authorizationStatus() async -> UNAuthorizationStatus
    func requestAuthorization(options: UNAuthorizationOptions) async throws -> Bool
    func add(_ request: UNNotificationRequest) async throws
    func removePendingNotificationRequests(withIdentifiers identifiers: [String])
}

struct SystemStudyNotificationCenter: StudyNotificationCenter {
    func authorizationStatus() async -> UNAuthorizationStatus {
        await UNUserNotificationCenter.current().notificationSettings().authorizationStatus
    }

    func requestAuthorization(options: UNAuthorizationOptions) async throws -> Bool {
        try await UNUserNotificationCenter.current().requestAuthorization(options: options)
    }

    func add(_ request: UNNotificationRequest) async throws {
        try await UNUserNotificationCenter.current().add(request)
    }

    func removePendingNotificationRequests(withIdentifiers identifiers: [String]) {
        UNUserNotificationCenter.current().removePendingNotificationRequests(withIdentifiers: identifiers)
    }
}

@MainActor
@Observable
final class StudyReminderManager {
    static let dailyReminderIdentifier = "alef.daily-study-reminder"
    // Retain the original identifier for the first request and for daily repeats.
    static let reminderIdentifiers = (0..<7).map { index in
        index == 0 ? dailyReminderIdentifier : "\(dailyReminderIdentifier).\(index)"
    }
    static let openReminderNotification = Notification.Name("alef.reminder.open")
    private static var hasPendingOpen = false
    private static var lastOpenedReminderDate: Date?

    nonisolated static func requestOpen(for response: UNNotificationResponse) {
        guard response.actionIdentifier == UNNotificationDefaultActionIdentifier else { return }
        let identifier = response.notification.request.identifier
        let deliveryDate = response.notification.date
        Task { @MainActor in
            // A tap that launches the app can reach both the scene and notification delegates.
            guard reminderIdentifiers.contains(identifier), lastOpenedReminderDate != deliveryDate else { return }
            lastOpenedReminderDate = deliveryDate
            hasPendingOpen = true
            NotificationCenter.default.post(name: openReminderNotification, object: nil)
        }
    }

    static func takePendingOpen() -> Bool {
        guard hasPendingOpen else { return false }
        hasPendingOpen = false
        return true
    }

    private(set) var authorizationStatus: UNAuthorizationStatus = .notDetermined
    private(set) var lastError: String?
    private(set) var nextScheduledDate: Date?
    @ObservationIgnored private var schedulingTask: Task<Void, Never>?
    private let center: any StudyNotificationCenter

    init(center: any StudyNotificationCenter = SystemStudyNotificationCenter()) {
        self.center = center
    }

    func refreshAuthorizationStatus() async {
        authorizationStatus = await center.authorizationStatus()
    }

    func requestAuthorization() async -> Bool {
        do {
            let granted = try await center.requestAuthorization(options: [.alert, .sound, .badge])
            lastError = nil
            await refreshAuthorizationStatus()
            return granted
        } catch {
            lastError = error.localizedDescription
            await refreshAuthorizationStatus()
            return false
        }
    }

    func sync(preferences: ReminderPreferences, reviews: StudyReminderReviews,
              now: Date = .now, calendar: Calendar = .current) async {
        let previous = schedulingTask
        previous?.cancel()
        let task = Task {
            await previous?.value
            guard !Task.isCancelled else { return }
            await updateSchedule(preferences: preferences, reviews: reviews, now: now, calendar: calendar)
        }
        schedulingTask = task
        await task.value
    }

    private func updateSchedule(preferences: ReminderPreferences, reviews: StudyReminderReviews,
                                now: Date, calendar: Calendar) async {
        await refreshAuthorizationStatus()
        guard !Task.isCancelled else { return }
        let requests = Self.isAuthorized(authorizationStatus)
            ? Self.makeRequests(preferences: preferences, reviews: reviews, now: now, calendar: calendar) : []
        // Switching back to a daily repeat or clearing the last due item must
        // also retire the remaining one-shot requests from the previous window.
        let unused = Array(Self.reminderIdentifiers.dropFirst(requests.count))
        if !unused.isEmpty { center.removePendingNotificationRequests(withIdentifiers: unused) }
        guard !requests.isEmpty else {
            nextScheduledDate = nil
            lastError = nil
            return
        }
        do {
            for request in requests {
                guard !Task.isCancelled else { return }
                try await center.add(request)
            }
            nextScheduledDate = Self.nextFireDate(preferences: preferences, reviews: reviews, now: now, calendar: calendar)
            lastError = nil
        } catch {
            center.removePendingNotificationRequests(withIdentifiers: Self.reminderIdentifiers)
            nextScheduledDate = nil
            lastError = error.localizedDescription
        }
    }

    static func isAuthorized(_ status: UNAuthorizationStatus) -> Bool {
        switch status {
        case .authorized, .provisional, .ephemeral: true
        default: false
        }
    }

    static func nextFireDate(preferences: ReminderPreferences, reviews: StudyReminderReviews,
                             now: Date, calendar: Calendar) -> Date? {
        guard preferences.enabled, preferences.isValid else { return nil }
        let time = DateComponents(hour: preferences.hour, minute: preferences.minute, second: 0)
        let nextTime = calendar.nextDate(after: now, matching: time, matchingPolicy: .nextTime)
        guard preferences.onlyWhenDue else { return nextTime }
        guard let earliest = reviews.earliest, let nextTime else { return nil }
        if nextTime >= earliest { return nextTime }

        // Allow a review due at exactly the preferred notification time.
        let beforeDue = earliest.addingTimeInterval(-1)
        let candidate = calendar.nextDate(after: beforeDue, matching: time, matchingPolicy: .nextTime)
        if let candidate, candidate >= earliest { return candidate }
        return calendar.nextDate(after: earliest, matching: time, matchingPolicy: .nextTime)
    }

    static func makeRequest(preferences: ReminderPreferences, reviews: StudyReminderReviews,
                            now: Date = .now, calendar: Calendar = .current) -> UNNotificationRequest? {
        makeRequests(preferences: preferences, reviews: reviews, now: now, calendar: calendar).first
    }

    static func makeRequests(preferences: ReminderPreferences, reviews: StudyReminderReviews,
                             now: Date = .now, calendar: Calendar = .current) -> [UNNotificationRequest] {
        guard var date = nextFireDate(preferences: preferences, reviews: reviews, now: now, calendar: calendar) else {
            return []
        }
        var requests: [UNNotificationRequest] = []
        let time = DateComponents(hour: preferences.hour, minute: preferences.minute, second: 0)
        for identifier in reminderIdentifiers {
            requests.append(makeRequest(identifier: identifier, preferences: preferences, reviews: reviews,
                                        fireDate: date, calendar: calendar))
            guard preferences.onlyWhenDue,
                  let tomorrow = calendar.date(byAdding: .day, value: 1, to: calendar.startOfDay(for: date)),
                  let next = calendar.nextDate(after: tomorrow.addingTimeInterval(-1), matching: time,
                                               matchingPolicy: .nextTime) else { break }
            date = next
        }
        return requests
    }

    private static func makeRequest(identifier: String, preferences: ReminderPreferences, reviews: StudyReminderReviews,
                                    fireDate: Date, calendar: Calendar) -> UNNotificationRequest {
        let content = UNMutableNotificationContent()
        content.sound = .default
        if preferences.onlyWhenDue {
            let counts = reviews.counts(dueAt: fireDate)
            content.title = studyL10n("Alef · 有 %lld 项复习已到期", counts.words + counts.letters + counts.expressions)
            switch (counts.words, counts.letters) {
            case _ where counts.expressions > 0:
                content.body = studyL10n("其中有 %lld 条课程表达，试着凭记忆说出来。", counts.expressions)
            case (0, let letters): content.body = studyL10n("有 %lld 个到期字母等你回顾。", letters)
            case (let words, 0): content.body = studyL10n("有 %lld 个到期单词等你回顾。", words)
            case (let words, let letters): content.body = studyL10n("有 %lld 个单词和 %lld 个字母等你回顾。", words, letters)
            }
        } else {
            content.title = studyL10n("Alef · 每日希伯来语时间")
            content.body = studyL10n("可以复习到期内容，或继续学习新词。")
        }
        let trigger: UNCalendarNotificationTrigger
        if preferences.onlyWhenDue {
            var components = calendar.dateComponents([.year, .month, .day, .hour, .minute], from: fireDate)
            components.calendar = calendar
            components.timeZone = calendar.timeZone
            trigger = UNCalendarNotificationTrigger(dateMatching: components, repeats: false)
        } else {
            let components = DateComponents(hour: preferences.hour, minute: preferences.minute)
            trigger = UNCalendarNotificationTrigger(dateMatching: components, repeats: true)
        }
        return UNNotificationRequest(identifier: identifier, content: content, trigger: trigger)
    }
}
