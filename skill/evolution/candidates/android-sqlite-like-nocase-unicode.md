# SQLite LIKE and COLLATE NOCASE Failing on Non-ASCII Unicode

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Store a normalized search column or use FTS4 or FTS5 with the `unicode61` tokenizer instead of relying on SQLite `LIKE` or `COLLATE NOCASE` for non-ASCII case-insensitive search.
- **Source Context:** Android `SQLiteDatabase` text collation (all Android API levels).
- **Evidence:** SQLite's `LIKE` operator and `COLLATE NOCASE` are case-insensitive only for ASCII characters (`A-Z`), failing to match non-ASCII Unicode characters case-insensitively.
