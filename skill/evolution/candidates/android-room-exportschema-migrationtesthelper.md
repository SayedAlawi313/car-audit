# Room @Database(exportSchema = false) Disabling MigrationTestHelper Verification

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Keep `exportSchema = true` on Room `@Database` and commit exported JSON schemas so `MigrationTestHelper` can verify every schema migration.
- **Source Context:** AndroidX Room `@Database(exportSchema = ...)` and `MigrationTestHelper` (all Android API levels).
- **Evidence:** Setting `exportSchema = false` disables `MigrationTestHelper` verification and risks `IllegalStateException: Migration didn't properly handle` in production.
