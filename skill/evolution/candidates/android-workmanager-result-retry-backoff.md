# WorkManager Result.failure() Bypassing setBackoffCriteria() Instead of Result.retry()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Return `ListenableWorker.Result.retry()` (rather than `Result.failure()`) on transient network or IO errors so WorkManager schedules retries using `setBackoffCriteria()`.
- **Source Context:** AndroidX WorkManager `ListenableWorker.Result.retry()` (all Android API levels).
- **Evidence:** Returning `Result.failure()` on transient errors terminates the work immediately without retrying.
