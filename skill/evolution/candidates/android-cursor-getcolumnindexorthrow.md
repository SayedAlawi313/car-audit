# Cursor.getColumnIndex() Returning -1 Instead of getColumnIndexOrThrow()

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Use `cursor.getColumnIndexOrThrow(name)` (or guard `index >= 0`) instead of passing `cursor.getColumnIndex(name)` directly to `getString()` or other column getters.
- **Source Context:** Android `android.database.Cursor` column lookup (all Android API levels).
- **Evidence:** `getColumnIndex()` returns `-1` when a column is missing or renamed; passing `-1` to `cursor.getString(-1)` throws `IllegalStateException` or `CursorIndexOutOfBoundsException`.
