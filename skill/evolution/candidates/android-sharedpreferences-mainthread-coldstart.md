# SharedPreferences Synchronous Main-Thread Disk I/O in Application.onCreate()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Avoid synchronous `SharedPreferences` reads on the main thread during `Application.onCreate()` or `Activity.onCreate()`; pre-warm asynchronously or migrate to Jetpack `DataStore`.
- **Source Context:** Android `SharedPreferences` initialization and disk reads (all Android API levels).
- **Evidence:** Reading `SharedPreferences` synchronously on the main thread during startup blocks on XML disk I/O (`StrictMode.DiskReadViolation`) and delays cold-start rendering.
