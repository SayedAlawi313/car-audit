# WorkManager `PeriodicWorkRequest` duplication/reset
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager `PeriodicWorkRequest` duplication/reset]**: - **WorkManager `PeriodicWorkRequest` duplication/reset**: Calling `WorkManager.enqueue()` in `Application.onCreate()` spawns duplicate periodic workers or resets the 15-minute timer on every launch; use `enqueueUniquePeriodicWork(name, ExistingPeriodicWorkPolicy.KEEP, request)`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
