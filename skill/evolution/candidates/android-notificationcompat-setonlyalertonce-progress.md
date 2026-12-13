# NotificationCompat.Builder.setOnlyAlertOnce(true) Omitted on Progress Updates

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Set `setOnlyAlertOnce(true)` on `NotificationCompat.Builder` for ongoing progress notifications updated repeatedly via `NotificationManager.notify()`.
- **Source Context:** Android `NotificationCompat.Builder.setOnlyAlertOnce()` (all Android API levels).
- **Evidence:** Updating an ongoing download or upload notification without `setOnlyAlertOnce(true)` re-triggers sound, vibration, and heads-up alerts on every progress tick.
