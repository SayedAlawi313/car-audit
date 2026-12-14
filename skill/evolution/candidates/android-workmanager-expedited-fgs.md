# WorkManager Expedited Foreground Service Crash
- **Target:** `playbooks/technology/software/mobile/push-notifications-and-lifecycle.md`
- **Rule:** * **[WorkManager Expedited Foreground Service Crash]**: Calling `setExpedited(OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED_WORK_REQUEST)` on Android 12+ while the app is in the background throws `ForegroundServiceStartNotAllowedException` -> Handle the exception or use `OutOfQuotaPolicy.DROP_WORK_REQUEST` when background execution is not strictly guaranteed.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** Fatal Exception: android.app.ForegroundServiceStartNotAllowedException
