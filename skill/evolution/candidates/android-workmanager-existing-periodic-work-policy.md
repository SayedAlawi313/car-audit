# WorkManager enqueueUniquePeriodicWork REPLACE vs KEEP/UPDATE Disruption

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager enqueueUniquePeriodicWork REPLACE vs KEEP/UPDATE Disruption]**: Calling `enqueueUniquePeriodicWork()` with `ExistingPeriodicWorkPolicy.REPLACE` cancels and deletes the existing periodic work chain on every app launch, causing unintended task restarts and dropped executions -> Use `ExistingPeriodicWorkPolicy.KEEP` to preserve an already-scheduled periodic worker, or `ExistingPeriodicWorkPolicy.UPDATE` when modifying constraints or input data without canceling the work chain.
- **Source Context:** Generic Android WorkManager ExistingPeriodicWorkPolicy runtime audit
- **Evidence:** Calling `enqueueUniquePeriodicWork()` with `ExistingPeriodicWorkPolicy.REPLACE` cancels and restarts active periodic work on every launch
