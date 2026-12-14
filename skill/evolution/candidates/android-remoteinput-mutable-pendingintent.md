# Notification RemoteInput Mutable PendingIntent Requirement
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Notification RemoteInput Mutable PendingIntent Requirement]**: Attaching a `RemoteInput` (inline reply) to a notification action whose `PendingIntent` uses `FLAG_IMMUTABLE` on Android 12+ (API 31+) prevents the system from populating `RemoteInput.getResultsFromIntent(intent)`, causing inline replies to arrive `null` -> Use `PendingIntent.FLAG_MUTABLE` (and an explicit `Intent` targeting your `BroadcastReceiver` or `Service`) for `RemoteInput` actions, and check `getResultsFromIntent()` for `null`.
- **Source Context:** Generic Android Notification RemoteInput inline-reply audit
- **Evidence:** `RemoteInput.getResultsFromIntent(intent)` returns `null` on API 31+ when the notification action `PendingIntent` is `FLAG_IMMUTABLE`.
