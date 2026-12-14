# ContentResolver Query Null Cursor
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[ContentResolver Query Null Cursor]**: `ContentResolver.query()` may return `null` instead of an empty `Cursor` if the underlying `ContentProvider` crashes or on certain OEM ROMs -> Always null-check the returned `Cursor` before attempting to use it in a `try-with-resources` block.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.NullPointerException: Attempt to invoke interface method 'boolean android.database.Cursor.moveToFirst()' on a null object reference
