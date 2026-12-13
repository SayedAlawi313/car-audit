# Deprecated JobIntentService Background Execution Failures on Modern Android

- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[Deprecated JobIntentService Background Execution Failures on Modern Android]**: Relying on deprecated `androidx.core.app.JobIntentService` for deferrable background work risks background execution limit failures and unmaintained `JobScheduler` edge cases on Android 11+ -> Migrate `JobIntentService` tasks to Jetpack `WorkManager` (`OneTimeWorkRequest` / `CoroutineWorker`) for guaranteed, constraint-aware background execution.
- **Source Context:** Generic Android JobIntentService background execution audit
- **Evidence:** Deprecated `JobIntentService` risks background execution limit failures on Android 11+ where `WorkManager` is required
