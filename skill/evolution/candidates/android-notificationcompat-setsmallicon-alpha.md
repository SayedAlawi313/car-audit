# NotificationCompat.Builder.setSmallIcon() Using Multi-Color Icon Rendering as White Square

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Use a single-color alpha-channel vector or PNG drawable for `NotificationCompat.Builder.setSmallIcon()` on API 21+.
- **Source Context:** Android `NotificationCompat.Builder.setSmallIcon()` (API 21+ status bar icon tinting).
- **Evidence:** Passing a multi-color or opaque-background drawable to `setSmallIcon()` renders as a solid white square in the status bar on API 21+.
