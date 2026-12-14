# WorkManager OutOfQuotaPolicy.DROP_WORK_REQUEST Silently Dropping Expedited Work

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Pass `OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED_WORK_REQUEST` instead of `DROP_WORK_REQUEST` to `setExpedited()` whenever the work must still execute if expedited quota is exhausted.
- **Source Context:** AndroidX WorkManager `OutOfQuotaPolicy` (all Android API levels).
- **Evidence:** Using `OutOfQuotaPolicy.DROP_WORK_REQUEST` silently drops the work request when the app's expedited quota is exhausted.
