# SQLiteOpenHelper.onDowngrade() Throwing SQLiteException on Schema Downgrade

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Override `SQLiteOpenHelper.onDowngrade()` if users can roll back app versions or downgrade database schemas, rather than relying on the default implementation.
- **Source Context:** Android `SQLiteOpenHelper.onDowngrade()` (API 11+).
- **Evidence:** The default `SQLiteOpenHelper.onDowngrade()` throws `SQLiteException: Can't downgrade database from version X to Y`, crashing the app on schema downgrade.
