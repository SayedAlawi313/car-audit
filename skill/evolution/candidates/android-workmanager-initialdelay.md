# WorkManager initialDelay Periodic
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Periodic InitialDelay]**: initialDelay on PeriodicWorkRequest only applies to the first run -> Calculate dynamic delays inside the worker if needed per-run
- **Source Context:** Generic Android WorkManager Scheduling
- **Evidence:** Periodic background task runs immediately on subsequent cycles despite initialDelay
