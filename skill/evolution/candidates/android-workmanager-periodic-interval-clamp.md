# WorkManager PeriodicWorkRequest 15-Minute Minimum Interval Clamping

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager PeriodicWorkRequest 15-Minute Minimum Interval Clamping]**: Scheduling a `PeriodicWorkRequest` with a repeat interval shorter than `PeriodicWorkRequest.MIN_PERIODIC_INTERVAL_MILLIS` (15 minutes) or flex duration below `MIN_PERIODIC_FLEX_MILLIS` (5 minutes) is silently clamped by `JobScheduler` / WorkManager to 15 minutes, causing missed sub-15-minute polling expectations -> Design periodic background sync for >= 15-minute intervals, or chain/reschedule `OneTimeWorkRequest`s when shorter intervals are genuinely required.
- **Source Context:** Generic Android WorkManager PeriodicWorkRequest runtime audit
- **Evidence:** Sub-15-minute `PeriodicWorkRequest` intervals are silently clamped to `MIN_PERIODIC_INTERVAL_MILLIS` (15 minutes) by WorkManager/JobScheduler
