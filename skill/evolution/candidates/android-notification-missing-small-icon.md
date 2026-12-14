# NotificationCompat Missing Small Icon Crash
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[NotificationCompat Missing Small Icon Crash]**: Building a `NotificationCompat.Builder` without calling `setSmallIcon()` throws an `IllegalArgumentException` when `NotificationManager.notify()` is called -> Always define a valid drawable resource for `setSmallIcon()`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.IllegalArgumentException: Invalid notification (no valid small icon)
