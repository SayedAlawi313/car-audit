# SQLiteDatabase Non-Exclusive Transaction
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Non-Exclusive Transaction]**: Exclusive transactions lock WAL -> Use beginTransactionNonExclusive() for concurrent WAL reads
- **Source Context:** Generic Android SQLiteDatabase transactions
- **Evidence:** android.database.sqlite.SQLiteDatabaseLockedException: database is locked
