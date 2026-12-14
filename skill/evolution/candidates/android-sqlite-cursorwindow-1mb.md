# SQLite CursorWindow 1MB limit
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[CursorWindow 1MB]**: Row exceeding 1MB crashes Cursor -> Do not store large BLOBs in SQLite, store paths to files instead
- **Source Context:** Generic Android SQLiteDatabase Query
- **Evidence:** android.database.sqlite.SQLiteBlobTooBigException: Row too big to fit into CursorWindow requiredPos=0, totalRows=1
