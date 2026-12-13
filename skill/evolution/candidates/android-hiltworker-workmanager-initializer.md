# HiltWorker Failure Without Removing Default WorkManagerInitializer

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[HiltWorker Failure Without Removing Default WorkManagerInitializer]**: Annotating a worker with `@HiltWorker` and `@AssistedInject` without removing `androidx.work.WorkManagerInitializer` from `androidx.startup.InitializationProvider` in `AndroidManifest.xml` causes WorkManager to initialize with the default factory instead of `HiltWorkerFactory`, crashing with `NoSuchMethodException` -> Implement `Configuration.Provider` on `@HiltAndroidApp Application` returning `HiltWorkerFactory` and add `tools:node="remove"` for `androidx.work.WorkManagerInitializer` in `AndroidManifest.xml`.
- **Source Context:** Generic Android Hilt WorkManager initialization audit
- **Evidence:** `@HiltWorker` without removing `WorkManagerInitializer` initializes the default factory, throwing `NoSuchMethodException` at runtime
