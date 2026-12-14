# PowerManager.WakeLock.acquire() Without Timeout Risking Battery Drain

- **Target:** playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** Always pass a bounded timeout to `WakeLock.acquire(timeoutMs)` and pair it with `release()` inside a `finally` block.
- **Source Context:** Android `android.os.PowerManager.WakeLock` (all Android API levels).
- **Evidence:** Calling `WakeLock.acquire()` without a timeout argument holds the CPU wake lock indefinitely if an exception or early return skips `release()`, causing severe battery drain.
