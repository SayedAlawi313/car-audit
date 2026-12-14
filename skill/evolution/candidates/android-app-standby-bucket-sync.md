# App Standby Bucket Sync Deferral
- **Target:** `skill/playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[App Standby Bucket Sync Deferral]**: Scheduling frequent background syncs without checking `UsageStatsManager.getAppStandbyBucket()` leads to silent OS deferral in `STANDBY_BUCKET_RESTRICTED`; inspect the bucket and batch with `WorkManager` constraints.
- **Source Context:** Generic Android App Standby Bucket background sync (PR #132)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
