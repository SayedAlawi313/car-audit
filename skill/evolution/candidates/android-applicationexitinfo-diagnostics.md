# Android 11+ ApplicationExitInfo Diagnostics for Silent Kills and ANRs

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Android 11+ ApplicationExitInfo Diagnostics for Silent Kills and ANRs]**: Relying solely on `UncaughtExceptionHandler` misses Low Memory Killer (`REASON_LOW_MEMORY`), native crashes, and ANR terminations, while calling `ActivityManager.getHistoricalProcessExitReasons()` on the main thread or without deduplicating by `getTimestamp()` causes startup jank and duplicate telemetry -> Query `getHistoricalProcessExitReasons()` off the main thread on API 30+ and persist the last seen `ApplicationExitInfo.getTimestamp()` to deduplicate ring-buffer entries.
- **Source Context:** Generic Android ApplicationExitInfo diagnostics runtime audit
- **Evidence:** `UncaughtExceptionHandler` misses LMK/ANR/native terminations, and un-deduplicated main-thread `getHistoricalProcessExitReasons()` calls cause startup jank and duplicate reports
