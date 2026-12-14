# WakeLock release in finally
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[WakeLock Leak]**: Exception bypasses release() causing battery drain -> Always wrap WakeLock release() in a finally block
- **Source Context:** Generic Android PowerManager WakeLock
- **Evidence:** Battery Historian shows WakeLock held indefinitely by app package
