# WorkManager permanent sync drop on 5xx/429
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager permanent sync drop on 5xx/429]**: - **WorkManager permanent sync drop on 5xx/429**: Returning `Result.failure()` on transient HTTP 5xx, 429, or `SocketTimeoutException` permanently halts the work chain and drops user mutations; return `Result.failure()` only for deterministic 4xx errors and `Result.retry()` for transient failures.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
