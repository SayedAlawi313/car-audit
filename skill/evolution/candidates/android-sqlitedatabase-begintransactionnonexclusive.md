# SQLiteDatabase Non-Exclusive Transaction
- **Target:** $(System.Collections.Hashtable.target)
- **Rule:** * **[Non-Exclusive Transaction]**: Exclusive transactions lock WAL -> Use beginTransactionNonExclusive() for concurrent WAL reads
- **Source Context:** Generic Android SQLiteDatabase transactions
- **Evidence:** android.database.sqlite.SQLiteDatabaseLockedException: database is locked
