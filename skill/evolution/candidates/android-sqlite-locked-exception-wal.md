# SQLite LockedException WAL Disabled
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[SQLite LockedException WAL Disabled]**: Accessing a SQLite database concurrently from multiple threads without Write-Ahead Logging (WAL) enabled throws `SQLiteDatabaseLockedException` -> Enable WAL via `SQLiteDatabase.enableWriteAheadLogging()` or use Room's default configuration.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** android.database.sqlite.SQLiteDatabaseLockedException: database is locked
