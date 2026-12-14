# SQLiteOpenHelper Missing setForeignKeyConstraintsEnabled(true)

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Call `db.setForeignKeyConstraintsEnabled(true)` inside `SQLiteOpenHelper.onConfigure()` when using foreign keys in raw `SQLiteOpenHelper` schemas.
- **Source Context:** Android `SQLiteDatabase.setForeignKeyConstraintsEnabled()` (API 16+).
- **Evidence:** SQLite disables foreign key constraints by default on every connection, so `ON DELETE CASCADE` and `RESTRICT` rules are silently ignored unless `setForeignKeyConstraintsEnabled(true)` is called.
