# Raw Cursor Not Closed Causing CursorWindowAllocationException

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Always close raw `Cursor` instances returned by `SupportSQLiteDatabase.query()` or `ContentResolver.query()` using `.use {}` in Kotlin or `close()` in a `finally` block.
- **Source Context:** Android `android.database.Cursor` resource management (all Android API levels).
- **Evidence:** Failing to close raw `Cursor` instances leaks SQLite `CursorWindow` memory and file descriptors, eventually throwing `CursorWindowAllocationException`.
