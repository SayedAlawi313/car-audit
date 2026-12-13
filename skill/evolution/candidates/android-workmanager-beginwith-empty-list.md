# WorkManager beginWith(emptyList) Throwing IllegalArgumentException

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Guard against empty `List<OneTimeWorkRequest>` before calling `WorkManager.beginWith(list)` or `WorkContinuation.then(list)` on dynamically built work chains.
- **Source Context:** AndroidX WorkManager `WorkManager.beginWith()` and `WorkContinuation.then()` (all Android API levels).
- **Evidence:** Passing an empty `List<OneTimeWorkRequest>` to `beginWith(list)` or `then(list)` throws `IllegalArgumentException` at runtime.
