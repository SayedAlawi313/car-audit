# NotificationManager.cancel(id) Silently Failing for Tag-Scoped Notifications

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pass the exact matching `tag` to `NotificationManager.cancel(tag, id)` when dismissing notifications posted via `notify(tag, id, notification)`.
- **Source Context:** Android `NotificationManager.cancel(String, int)` (all Android API levels).
- **Evidence:** Calling `cancel(id)` without the matching `tag` silently fails to dismiss tag-scoped notifications, leaving them stuck in the notification shade.
