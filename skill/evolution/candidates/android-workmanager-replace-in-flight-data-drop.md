# WorkManager `REPLACE` in-flight data drop
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager `REPLACE` in-flight data drop]**: - **WorkManager `REPLACE` in-flight data drop**: Using `ExistingWorkPolicy.REPLACE` on `enqueueUniqueWork()` for rapid user actions aborts an in-flight upload/sync mid-way; use `ExistingWorkPolicy.APPEND_OR_REPLACE` or `KEEP`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
