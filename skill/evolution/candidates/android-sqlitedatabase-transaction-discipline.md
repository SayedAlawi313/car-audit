# SQLiteDatabase.endTransaction() Without setTransactionSuccessful() Discipline

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Place `db.setTransactionSuccessful()` at the end of the `try` block and `if (db.inTransaction()) db.endTransaction()` in `finally` for every `SQLiteDatabase` transaction.
- **Source Context:** Android `SQLiteDatabase.setTransactionSuccessful()` and `endTransaction()` (all Android API levels).
- **Evidence:** Calling `endTransaction()` when `!db.inTransaction()` throws `IllegalStateException`, and omitting `setTransactionSuccessful()` before `finally { endTransaction() }` silently rolls back committed work.
