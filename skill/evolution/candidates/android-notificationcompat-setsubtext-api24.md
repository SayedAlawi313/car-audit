# NotificationCompat.Builder.setContentInfo() Deprecated in Favor of setSubText()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Use `NotificationCompat.Builder.setSubText()` instead of the deprecated `setContentInfo()` for secondary header text in notifications.
- **Source Context:** Android `NotificationCompat.Builder.setSubText()` (API 24+ deprecated `setContentInfo()`).
- **Evidence:** `setContentInfo()` was deprecated in API 24 and is ignored or mispositioned on modern Android notification templates.
