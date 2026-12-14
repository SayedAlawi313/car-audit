# Settings.System writability
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Settings.System ReadOnly]**: Many keys are read-only to apps -> Store app-specific settings in SharedPreferences, not Settings.System
- **Source Context:** Generic Android Settings Provider
- **Evidence:** java.lang.SecurityException: You cannot keep your settings in the secure settings
