# CoroutineWorker Cancellation Swallow
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[CoroutineWorker Cancellation]**: Swallowing CancellationException marks cancelled work as failed -> Rethrow CancellationException in catch blocks
- **Source Context:** Generic Android WorkManager CoroutineWorker
- **Evidence:** WorkManager logs show FAILED state instead of CANCELLED when constraints are unmet
