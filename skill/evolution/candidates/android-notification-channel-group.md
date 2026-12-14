# NotificationChannelGroup Deletion Crash Android 14
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[NotificationChannelGroup Deletion Android 14]**: Deleting notification channel groups without verifying associated channels causes system notification manager inconsistency on API 34+. -> Delete all child notification channels before removing NotificationChannelGroup via NotificationManager.
- **Source Context:** Notification channel groups
- **Evidence:** Runtime exception and validation trace for android-notification-channel-group
