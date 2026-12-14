# JobScheduler 100-Job Quota `IllegalStateException`
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[JobScheduler 100-Job Quota `IllegalStateException`]**: Scheduling dozens of granular `JobScheduler` or distinct `WorkManager` tasks hits the OS 100-job per-UID limit and throws `IllegalStateException` -> Batch granular work into a local Room/SQLite queue processed by one `WorkManager` job via `ExistingWorkPolicy.APPEND`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
