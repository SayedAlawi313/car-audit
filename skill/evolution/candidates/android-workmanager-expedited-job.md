# WorkManager Expedited Job Foreground Service Quota
- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[WorkManager Expedited Job Quota Exceeded]**: When executing expedited WorkManager tasks on Android 14+ (API 34) that exceed system expedited quota or lack declared foreground service types in the manifest, the OS throws ForegroundServiceStartNotAllowedException or drops execution priority. -> Configure WorkRequest.Builder.setExpedited with OutOfQuotaPolicy.RUN_AS_NON_EXPEDITED fallback and declare appropriate FOREGROUND_SERVICE permissions.
- **Source Context:** Android WorkManager runtime execution under API 34+ background restrictions
- **Evidence:** ForegroundServiceStartNotAllowedException during background sync initialization
