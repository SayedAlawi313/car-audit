# SQLiteDatabase Long Batch Transactions Starving Readers Without yieldIfContendedSafely()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Call `db.yieldIfContendedSafely()` periodically inside large `SQLiteDatabase` batch `INSERT` or `UPDATE` transactions so concurrent readers are not starved.
- **Source Context:** Android `SQLiteDatabase.yieldIfContendedSafely()` (all Android API levels).
- **Evidence:** Running large write loops inside a single `SQLiteDatabase` transaction without yielding starves concurrent readers and UI queries for the entire batch duration.
