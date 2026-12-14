# Silent LMK & native crash blind spot
- **Target:** `skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Silent LMK & native crash blind spot]**: - **Silent LMK & native crash blind spot**: Relying only on `UncaughtExceptionHandler` misses OS Low Memory Killer kills, native `SIGSEGV`s, and ANRs; query `ActivityManager.getHistoricalProcessExitReasons()` on startup to log `REASON_LOW_MEMORY`, `REASON_ANR`, and `REASON_CRASH_NATIVE`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
