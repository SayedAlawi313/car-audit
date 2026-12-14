# WorkManager Database Bloat Without Periodic pruneWork()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Periodically call `WorkManager.getInstance(context).pruneWork()` in long-lived apps that enqueue frequent one-time or unique work requests.
- **Source Context:** AndroidX WorkManager `pruneWork()` (all Android API levels).
- **Evidence:** Without periodic `pruneWork()`, WorkManager's internal SQLite database accumulates thousands of finished `WorkSpec` rows, slowing down `WorkManager` queries.
