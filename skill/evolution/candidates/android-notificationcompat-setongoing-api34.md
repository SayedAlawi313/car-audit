# NotificationCompat.Builder.setOngoing(true) Swipeable on Android 14+

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Do not assume `NotificationCompat.Builder.setOngoing(true)` makes a non-foreground-service notification non-dismissible on Android 14 (API 34+); handle user dismissal gracefully.
- **Source Context:** Android 14 (API 34+) non-dismissible notification behavior changes.
- **Evidence:** Starting in Android 14 (API 34+), users can swipe away non-foreground-service `setOngoing(true)` notifications on unlocked devices.
