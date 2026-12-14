# SharedPreferences Apply ANR Blocking
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[SharedPreferences Apply ANR Blocking]**: Using `SharedPreferences.apply()` schedules an asynchronous write, but the Activity lifecycle methods like `onStop()` block the main thread waiting for all pending applies to finish (fsync), causing ANRs -> Use Jetpack DataStore or Room for heavy I/O operations instead of large SharedPreferences updates.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** ANR at android.app.QueuedWork.waitToFinish() during Activity.onStop()
