# BackupManager Missing dataChanged Notification
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[BackupManager Missing dataChanged Notification]**: Modifying `SharedPreferences` or local files backed by `BackupAgent` without calling `BackupManager.dataChanged(packageName)` prevents the system from scheduling a key-value backup pass -> Call `BackupManager.dataChanged()` after committing backup-eligible preferences, and configure `android:fullBackupContent` / `android:dataExtractionRules` (API 31+) to exclude sensitive tokens.
- **Source Context:** Generic Android Auto Backup and BackupManager audit
- **Evidence:** Key-value backup never triggers after preference updates when `BackupManager.dataChanged()` is omitted.
