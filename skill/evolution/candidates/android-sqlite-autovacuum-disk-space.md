# SQLiteDatabase PRAGMA auto_vacuum Requiring VACUUM and 2x Free Disk Space

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Configure `PRAGMA auto_vacuum = FULL` before creating tables (or run `VACUUM` only when at least 2x the database size in free storage is available and handle `SQLiteFullException`).
- **Source Context:** Android `SQLiteDatabase` `VACUUM` and `auto_vacuum` (all Android API levels).
- **Evidence:** Setting `PRAGMA auto_vacuum = FULL` after tables are created has no effect until `VACUUM` runs, and `VACUUM` fails with `SQLiteFullException` if free storage is less than twice the database size.
