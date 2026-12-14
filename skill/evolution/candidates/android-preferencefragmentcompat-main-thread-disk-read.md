# PreferenceFragmentCompat Main-Thread Disk Read
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[PreferenceFragmentCompat Main-Thread Disk Read]**: Calling `PreferenceManager.getDefaultSharedPreferences()` or `setPreferencesFromResource()` synchronously on the main thread during cold start triggers `StrictMode` disk-read violations and frame drops -> Pre-warm `SharedPreferences` on a background I/O dispatcher or migrate settings to `DataStore`, and avoid synchronous `SharedPreferences` reads in `Application.onCreate()`.
- **Source Context:** Generic Android PreferenceFragmentCompat startup audit
- **Evidence:** `StrictModeDiskReadViolation` in `PreferenceManager.getDefaultSharedPreferences()` during `PreferenceFragmentCompat.onCreatePreferences()`.
