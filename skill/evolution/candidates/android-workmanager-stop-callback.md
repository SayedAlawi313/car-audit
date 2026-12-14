# WorkManager onStopped
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[WorkManager onStopped]**: Worker threads keep running after OS cancellation -> Periodically check isStopped() or respect Coroutine cancellation
- **Source Context:** Generic Android WorkManager Worker
- **Evidence:** Worker continues doing heavy I/O 5 minutes after constraints are no longer met
