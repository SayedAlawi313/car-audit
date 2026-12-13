# Room createFromAsset Corruption
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Room Asset DB]**: Corrupted asset DB causes unrecoverable crash on open -> Validate asset DB size/checksum before builder execution
- **Source Context:** Generic Android Room Database builder
- **Evidence:** android.database.sqlite.SQLiteDatabaseCorruptException: database disk image is malformed
