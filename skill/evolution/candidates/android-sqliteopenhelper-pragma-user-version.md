# SQLiteDatabase Manual PRAGMA user_version Conflicting With SQLiteOpenHelper

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Never modify `PRAGMA user_version` manually on a database managed by `SQLiteOpenHelper`; let `SQLiteOpenHelper` manage schema versioning via `onUpgrade()` and `onDowngrade()`.
- **Source Context:** Android `SQLiteOpenHelper` schema version management (all Android API levels).
- **Evidence:** Modifying `PRAGMA user_version` manually conflicts with `SQLiteOpenHelper`'s internal version tracking, causing `onUpgrade()` or `onDowngrade()` to be skipped or re-run unexpectedly.
