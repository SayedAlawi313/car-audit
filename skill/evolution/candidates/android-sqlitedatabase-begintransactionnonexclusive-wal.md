# SQLiteDatabase.beginTransaction() Blocking Concurrent Readers in WAL Mode

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Use `SQLiteDatabase.beginTransactionNonExclusive()` instead of `beginTransaction()` when WAL mode is enabled so concurrent read transactions on other threads are not blocked.
- **Source Context:** Android `SQLiteDatabase.beginTransactionNonExclusive()` (API 11+).
- **Evidence:** Exclusive `beginTransaction()` blocks concurrent read transactions in WAL mode, causing UI-thread stalls or `SQLiteDatabaseLockedException`.
