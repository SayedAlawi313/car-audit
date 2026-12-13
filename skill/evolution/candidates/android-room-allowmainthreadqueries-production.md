# Room allowMainThreadQueries() Left Enabled in Production Builds

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Restrict `RoomDatabase.Builder.allowMainThreadQueries()` to unit tests only (such as `Room.inMemoryDatabaseBuilder`); never enable it on production `Room.databaseBuilder()` instances.
- **Source Context:** AndroidX Room `RoomDatabase.Builder.allowMainThreadQueries()` (all Android API levels).
- **Evidence:** Calling `allowMainThreadQueries()` in production blocks the UI thread on SQLite disk reads and writes, causing ANRs.
