# CoroutineWorker Cancellation Swallow
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[CoroutineWorker Cancellation]**: Swallowing CancellationException marks cancelled work as failed -> Rethrow CancellationException in catch blocks
- **Source Context:** Generic Android WorkManager CoroutineWorker
- **Evidence:** WorkManager logs show FAILED state instead of CANCELLED when constraints are unmet
