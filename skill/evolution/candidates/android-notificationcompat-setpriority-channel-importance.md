# NotificationCompat.Builder.setPriority() Ignored on API 26+ Without Channel Importance

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Configure `NotificationChannel.importance` (such as `IMPORTANCE_HIGH`) on API 26+ in addition to `NotificationCompat.Builder.setPriority()` for pre-API 26 parity.
- **Source Context:** Android `NotificationCompat.Builder.setPriority()` and `NotificationChannel` (API 26+).
- **Evidence:** Calling `setPriority(PRIORITY_HIGH)` alone has no effect on Android 8.0 (API 26+) because heads-up and sound behavior are governed by `NotificationChannel.importance`.
