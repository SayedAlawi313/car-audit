# NotificationCompat.Builder.setTimeoutAfter() Ignored on API Below 26

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Schedule explicit `NotificationManager.cancel()` (via `AlarmManager` or `WorkManager`) on API below 26 when using `NotificationCompat.Builder.setTimeoutAfter(durationMs)` for auto-dismissal.
- **Source Context:** Android `NotificationCompat.Builder.setTimeoutAfter()` (API 26+).
- **Evidence:** `setTimeoutAfter(durationMs)` auto-cancels notifications on Android 8.0+ (API 26+) but is a silent no-op on API below 26.
