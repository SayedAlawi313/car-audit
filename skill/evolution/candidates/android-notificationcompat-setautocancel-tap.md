# NotificationCompat.Builder.setAutoCancel(true) Omitted on Tappable Notifications

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Set `setAutoCancel(true)` on `NotificationCompat.Builder` whenever attaching `setContentIntent(pendingIntent)` to a tappable notification.
- **Source Context:** Android `NotificationCompat.Builder.setAutoCancel()` (all Android API levels).
- **Evidence:** Omitting `setAutoCancel(true)` leaves the notification lingering in the notification shade after the user taps it.
