# WorkManager CoroutineWorker Crash on setExpedited() Without getForegroundInfo()

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager CoroutineWorker Crash on setExpedited() Without getForegroundInfo()]**: Calling `setExpedited()` on a `OneTimeWorkRequest` backed by a `CoroutineWorker` without overriding `suspend fun getForegroundInfo()` throws `IllegalStateException` / `NotImplemented` on Android < 12 when WorkManager falls back to a foreground service -> Always override `getForegroundInfo()` in any `CoroutineWorker` scheduled with `setExpedited()`.
- **Source Context:** Generic Android WorkManager CoroutineWorker runtime audit
- **Evidence:** Calling `setExpedited()` on `CoroutineWorker` without `getForegroundInfo()` throws `IllegalStateException` on Android < 12
