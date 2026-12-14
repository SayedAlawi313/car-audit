# SQLiteDatabase.compileStatement() SQLiteStatement Not Closed in finally

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Always close `SQLiteStatement` instances created via `db.compileStatement(sql)` using `.use {}` in Kotlin or `close()` in a `finally` block.
- **Source Context:** Android `SQLiteStatement` resource management (all Android API levels).
- **Evidence:** Leaving `SQLiteStatement` open after batch inserts or updates leaks native SQLite statement handles.
