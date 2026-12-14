# StrictMode DiskReadViolation
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[StrictMode DiskRead]**: Initializing SharedPreferences reads from disk synchronously -> Pre-warm SharedPreferences in Application.onCreate() on a background thread
- **Source Context:** Generic Android StrictMode policies
- **Evidence:** StrictMode policy violation: android.os.strictmode.DiskReadViolation
