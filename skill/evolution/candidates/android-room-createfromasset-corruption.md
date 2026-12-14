# Room createFromAsset Corruption
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room Asset DB]**: Corrupted asset DB causes unrecoverable crash on open -> Validate asset DB size/checksum before builder execution
- **Source Context:** Generic Android Room Database builder
- **Evidence:** android.database.sqlite.SQLiteDatabaseCorruptException: database disk image is malformed
