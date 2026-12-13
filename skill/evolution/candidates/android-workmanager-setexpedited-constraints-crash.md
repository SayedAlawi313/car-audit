# WorkManager setExpedited() Combined With Charging or Idle Constraints

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Never combine `setExpedited()` with `Constraints.Builder().setRequiresCharging(true)` or `setRequiresDeviceIdle(true)` on a `WorkRequest.Builder`.
- **Source Context:** AndroidX WorkManager `WorkRequest.Builder.setExpedited()` (all Android API levels).
- **Evidence:** Combining `setExpedited()` with charging or device-idle constraints throws `IllegalArgumentException` at build time because expedited work cannot require charging or device idle.
