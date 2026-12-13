# SQLiteDatabase.insert() Silently Returning -1 Instead of insertOrThrow()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Check for `-1L` when calling `SQLiteDatabase.insert()` or use `SQLiteDatabase.insertOrThrow()` so constraint violations are never silently ignored.
- **Source Context:** Android `android.database.sqlite.SQLiteDatabase` (all Android API levels).
- **Evidence:** `SQLiteDatabase.insert()` catches `SQLException` internally and returns `-1L` on constraint violations, silently dropping data if the return value is unchecked.
