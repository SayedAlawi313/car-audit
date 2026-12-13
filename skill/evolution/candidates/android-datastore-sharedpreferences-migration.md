# DataStore SharedPreferencesMigration Key Filtering and EncryptedSharedPreferences

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[DataStore SharedPreferencesMigration Key Filtering and EncryptedSharedPreferences]**: Migrating from `SharedPreferences` to DataStore without `produceMigrations = { listOf(SharedPreferencesMigration(...)) }` risks reading unmigrated data or losing keys, while omitting `keysToMigrate` migrates and deletes the entire legacy file -> Pass `SharedPreferencesMigration` via `produceMigrations` (using `produceSharedPreferences` for `EncryptedSharedPreferences` and `keysToMigrate` for partial migrations) so DataStore completes migration atomically before any read or write.
- **Source Context:** Generic Android DataStore SharedPreferencesMigration audit
- **Evidence:** Migrating without `produceMigrations` or `keysToMigrate` risks reading unmigrated data or deleting unmigrated legacy `SharedPreferences` keys
