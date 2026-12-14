# WorkManager setForegroundAsync Execution Completion Race
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[WorkManager Foreground Completion Race]**: Invoking `ListenableWorker.setForegroundAsync()` concurrently as the worker's background work finishes can throw `ForegroundInfo` service dispatch exceptions or leave dangling foreground notifications if worker result is returned before binder callback settles -> Ensure `setForegroundAsync()` completes its future before returning WorkerResult.success() or handle cancellation gracefully.
- **Source Context:** Android Jetpack WorkManager ListenableWorker foreground notification dispatch audit
- **Evidence:** `ForegroundInfo` service start timeout or `IllegalStateException` when worker completes synchronously inside doWork().
