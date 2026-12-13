# Notification.MediaStyle Missing setMediaSession() Breaking Lockscreen Controls

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always call `setMediaSession(session.sessionToken)` on `Notification.MediaStyle` (or `MediaStyleNotificationHelper.MediaStyle`) when posting a media playback notification.
- **Source Context:** Android `Notification.MediaStyle` (API 21+).
- **Evidence:** Omitting `setMediaSession()` prevents SystemUI and lockscreen media controls from binding to the active `MediaSession`.
