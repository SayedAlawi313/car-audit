# PendingIntent.FLAG_NO_CREATE Returning null Passed to AlarmManager.cancel()

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always null-check the `PendingIntent?` returned by `PendingIntent.getBroadcast(..., FLAG_NO_CREATE)` (or `getActivity`/`getService`) before passing it to `AlarmManager.cancel()`.
- **Source Context:** Android `PendingIntent.FLAG_NO_CREATE` with `AlarmManager.cancel()` (all Android API levels).
- **Evidence:** `FLAG_NO_CREATE` returns `null` when no matching `PendingIntent` exists; passing `null` to `AlarmManager.cancel(null)` throws `NullPointerException`.
