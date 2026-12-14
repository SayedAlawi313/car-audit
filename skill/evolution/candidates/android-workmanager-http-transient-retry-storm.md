# WorkManager HTTP transient retry storm
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager HTTP transient retry storm]**: - **WorkManager HTTP transient retry storm**: Returning `Result.retry()` on HTTP 429/503 without an explicit backoff policy triggers rapid retries that hammer overloaded servers and drain battery; configure `setBackoffCriteria(BackoffPolicy.EXPONENTIAL, ...)` on the `WorkRequest`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
