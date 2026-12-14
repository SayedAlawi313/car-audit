# Candidate: JobScheduler User-Initiated Data Transfer Requirements
Target: playbooks/technology/software/mobile/offline-first-and-sync.md
Rule: Calling `JobInfo.Builder.setUserInitiated(true)` on Android 14+ (API 34+) without `RUN_USER_INITIATED_JOBS` permission, `setRequiredNetworkType()`, and `setEstimatedNetworkBytes()` throws `SecurityException` or `IllegalArgumentException` at schedule time. Declare `android.permission.RUN_USER_INITIATED_JOBS` in `AndroidManifest.xml` and configure both network type and estimated bytes before calling `JobScheduler.schedule()`.
Source Context: Generic Android offline-first sync and large-file transfer scheduling audit
Evidence: `JobInfo.Builder.setUserInitiated(true).build()` throws `IllegalArgumentException` when `setEstimatedNetworkBytes()` or `setRequiredNetworkType()` is omitted, and `JobScheduler.schedule()` throws `SecurityException` without `RUN_USER_INITIATED_JOBS`.
