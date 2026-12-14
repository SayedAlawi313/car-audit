# AppStandbyBucket Throttled Background Work
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[AppStandbyBucket Throttled Background Work]**: Scheduling frequent background jobs or network syncs without accounting for `UsageStatsManager.getAppStandbyBucket()` (API 28+) results in deferred `WorkManager` / `JobScheduler` execution and rate-limited FCM high-priority messages when the app is in `STANDBY_BUCKET_RARE` or `STANDBY_BUCKET_RESTRICTED` -> Check `getAppStandbyBucket()` on API 28+ before assuming immediate background execution, and batch non-urgent syncs via `WorkManager`.
- **Source Context:** Generic Android App Standby Buckets background-execution audit
- **Evidence:** Background jobs deferred up to 24+ hours when `getAppStandbyBucket()` returns `STANDBY_BUCKET_RARE` or `STANDBY_BUCKET_RESTRICTED`.
