# Media3 MediaSessionService Resource Leak & Notification Failure Without super Calls

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Media3 MediaSessionService Resource Leak & Notification Failure Without super Calls]**: Overriding `onStartCommand()` or `onTaskRemoved()` in `MediaSessionService` without calling `super`, or failing to call `player.release()` and `mediaSession.release()` in `onDestroy()`, breaks Media3's foreground notification management and leaks native decoder resources -> Always call `super.onStartCommand()` / `super.onTaskRemoved()` and release both `player` and `mediaSession` in `onDestroy()` before `super.onDestroy()`.
- **Source Context:** Generic Android Media3 MediaSessionService lifecycle audit
- **Evidence:** Omitting `super` in `MediaSessionService` lifecycle overrides breaks foreground notifications, and omitting `release()` leaks decoder resources
