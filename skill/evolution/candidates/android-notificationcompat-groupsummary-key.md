# NotificationCompat.Builder.setGroupSummary(true) Without Matching setGroup()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pair `NotificationCompat.Builder.setGroupSummary(true)` with `setGroup(groupKey)` using the exact same `groupKey` as the child notifications.
- **Source Context:** Android `NotificationCompat.Builder.setGroupSummary()` (API 24+).
- **Evidence:** Calling `setGroupSummary(true)` without a matching `setGroup(groupKey)` breaks notification bundling on Android 7.0+ (API 24+).
