# Sensitive or Device-Bound Files Stored in filesDir Instead of noBackupFilesDir

- **Target:** playbooks/technology/software/mobile/android-security-and-runtime-code.md
- **Rule:** Store device-bound tokens, cryptographic keys, and ephemeral caches in `context.noBackupFilesDir` rather than `context.filesDir` (unless explicitly excluded via backup rules).
- **Source Context:** Android `Context.getNoBackupFilesDir()` and Auto Backup (API 21+).
- **Evidence:** Files written to `context.filesDir` are automatically included in Android Auto Backup (`allowBackup="true"`), risking cloud backup of device-bound secrets or stale state across device restores.
