# Unbounded SQLite Caches Crashing With SQLiteFullException

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Enforce bounded cache eviction (TTL or max-row/size limits) on local SQLite caches and catch `SQLiteFullException` gracefully on write paths.
- **Source Context:** Android `android.database.sqlite.SQLiteFullException` (all Android API levels).
- **Evidence:** Unbounded local SQLite caches that never evict stale rows or handle `SQLiteFullException` crash background sync workers and UI writes when device storage is full.
