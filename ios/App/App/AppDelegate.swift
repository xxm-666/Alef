import SwiftUI
import UIKit
import UserNotifications

@UIApplicationMain
final class AppDelegate: UIResponder, UIApplicationDelegate, UNUserNotificationCenterDelegate {
    func application(
        _ application: UIApplication,
        didFinishLaunchingWithOptions launchOptions: [UIApplication.LaunchOptionsKey: Any]? = nil
    ) -> Bool {
        UNUserNotificationCenter.current().delegate = self
        return true
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        willPresent notification: UNNotification,
        withCompletionHandler completionHandler: @escaping (UNNotificationPresentationOptions) -> Void
    ) {
        completionHandler([.banner, .sound])
    }

    func application(_ application: UIApplication, handleEventsForBackgroundURLSession identifier: String,
                     completionHandler: @escaping () -> Void) {
        if identifier == StudyCourseAudioPacks.sessionID {
            StudyCourseAudioPacks.shared.handleBackgroundEvents(completion: completionHandler)
        } else if identifier == StudyLocalASRManager.sessionID {
            StudyLocalASRManager.shared.handleBackgroundEvents(completion: completionHandler)
        } else {
            completionHandler()
        }
    }

    func userNotificationCenter(
        _ center: UNUserNotificationCenter,
        didReceive response: UNNotificationResponse,
        withCompletionHandler completionHandler: @escaping () -> Void
    ) {
        StudyReminderManager.requestOpen(for: response)
        completionHandler()
    }
}

final class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private var audio: StudyAudio?
    private var progress: StudyProgress?
    private var reminders: StudyReminderManager?
    private var folderSync: StudyFolderSyncManager?
    private var legacyImport: LegacyStudyImport?

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession, options connectionOptions: UIScene.ConnectionOptions) {
        guard let windowScene = scene as? UIWindowScene else { return }
        let window = UIWindow(windowScene: windowScene)
        self.window = window

        do {
            let content = try StudyContent.load(localeCode: StudyProgress.savedLocaleCode())
            let progress = StudyProgress(letterIDs: Set(content.letters.map(\.id)),
                                         wordIDs: Set(content.uniqueWords.map(\.studyID)),
                                         retiredWordIds: content.studyWordRedirects)
            self.progress = progress
            progress.widgetRequest = connectionOptions.urlContexts.lazy
                .compactMap { StudyWidgetRoute(url: $0.url) }.first
            let courseAudio = StudyCourseAudioPacks.shared
            courseAudio.configure(catalogURL: content.courseAudioCatalogUrl)
            let localASR = StudyLocalASRManager.shared
            let audio = StudyAudio(recordings: content.audio, courseAudio: courseAudio,
                                   downloadedLibraryAudio: content.downloadedLibraryAudio)
            self.audio = audio
            let reminders = StudyReminderManager()
            self.reminders = reminders
            let folderSync = StudyFolderSyncManager()
            self.folderSync = folderSync
            window.rootViewController = UIHostingController(rootView: StudyRootView(content: content)
                .environment(progress)
                .environment(reminders)
                .environment(folderSync)
                .environment(audio)
                .environment(courseAudio)
                .environment(localASR))
            if progress.needsLegacyMigration {
                let migration = LegacyStudyImport(progress: progress)
                legacyImport = migration
                migration.start()
            }
        } catch {
            window.rootViewController = UIHostingController(rootView:
                ContentUnavailableView("无法载入学习资料", systemImage: "book.closed",
                                       description: Text("此版本的学习资料缺失或损坏。"))
                    .foregroundStyle(StudyTheme.system.ink)
                    .tint(StudyTheme.system.accent)
                    .background(StudyTheme.system.canvas.ignoresSafeArea())
            )
            NSLog("Alef could not load its study resources: %@", error.localizedDescription)
        }
        window.makeKeyAndVisible()
        if let response = connectionOptions.notificationResponse {
            StudyReminderManager.requestOpen(for: response)
        }
    }

    func scene(_ scene: UIScene, openURLContexts contexts: Set<UIOpenURLContext>) {
        if let route = contexts.lazy.compactMap({ StudyWidgetRoute(url: $0.url) }).first {
            progress?.widgetRequest = route
        }
    }

    func sceneWillResignActive(_ scene: UIScene) {
        audio?.stop()
    }
}
