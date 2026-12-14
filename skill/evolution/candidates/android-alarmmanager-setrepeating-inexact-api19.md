# AlarmManager.setRepeating() Inexact Batching Behavior Since API 19

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Do not rely on `AlarmManager.setRepeating()` for exact periodic timing on API 19+; reschedule one-shot alarms via `setExactAndAllowWhileIdle()` or migrate periodic background work to `WorkManager`.
- **Source Context:** Android `AlarmManager.setRepeating()` (API 19+).
- **Evidence:** Starting in API 19, `AlarmManager.setRepeating()` is inexact and batched by the OS to save battery, delaying triggers unpredictably.
