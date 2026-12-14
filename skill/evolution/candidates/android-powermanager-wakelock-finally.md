# WakeLock release in finally
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[WakeLock Leak]**: Exception bypasses release() causing battery drain -> Always wrap WakeLock release() in a finally block
- **Source Context:** Generic Android PowerManager WakeLock
- **Evidence:** Battery Historian shows WakeLock held indefinitely by app package
