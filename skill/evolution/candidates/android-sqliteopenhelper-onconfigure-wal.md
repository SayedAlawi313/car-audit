# SQLiteOpenHelper WAL Mode Configured in onOpen() Instead of onConfigure()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Call `enableWriteAheadLogging()` or execute `PRAGMA` statements (such as `PRAGMA foreign_keys = ON`) inside `SQLiteOpenHelper.onConfigure()` rather than `onOpen()`.
- **Source Context:** Android `SQLiteOpenHelper` configuration (API 16+).
- **Evidence:** Enabling WAL mode or changing journal mode inside `onOpen()` can fail with `SQLiteException: cannot change into wal mode from within a transaction` because `SQLiteOpenHelper` may already hold a transaction.
