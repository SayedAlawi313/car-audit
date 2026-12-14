# WorkManager Expedited Quota Exceeded
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Expedited Quota]**: Out of quota throws exception if policy is RUN_AS_NON_EXPEDITED_WORK_REQUEST and app is restricted -> Catch exception or use standard work
- **Source Context:** Generic Android WorkManager Expedited
- **Evidence:** android.app.ForegroundServiceStartNotAllowedException due to exhausted background quota
