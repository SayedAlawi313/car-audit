# WorkManager Reactive Observation via getWorkInfosForUniqueWorkFlow

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager Reactive Observation via getWorkInfosForUniqueWorkFlow]**: Polling `WorkManager.getWorkInfosForUniqueWork(name).get()` on the main thread blocks UI or misses intermediate `WorkInfo.State.RUNNING` progress updates -> Collect `workManager.getWorkInfosForUniqueWorkFlow(name)` inside `repeatOnLifecycle(Lifecycle.State.STARTED)` to observe state, progress, and output data reactively without leaks.
- **Source Context:** Generic Android WorkManager reactive observation audit
- **Evidence:** Polling `getWorkInfosForUniqueWork().get()` blocks UI or misses intermediate `WorkInfo` progress updates compared to `getWorkInfosForUniqueWorkFlow()`
