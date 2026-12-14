# StrictMode DiskReadViolation
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[StrictMode DiskRead]**: Initializing SharedPreferences reads from disk synchronously -> Pre-warm SharedPreferences in Application.onCreate() on a background thread
- **Source Context:** Generic Android StrictMode policies
- **Evidence:** StrictMode policy violation: android.os.strictmode.DiskReadViolation
