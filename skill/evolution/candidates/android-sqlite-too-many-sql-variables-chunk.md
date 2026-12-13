# SQLite and Room WHERE id IN (:ids) Exceeding Host Parameter Limit

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Chunk large ID lists into batches of `<= 900` items before passing them to `WHERE id IN (:ids)` in Room `@Query` or raw SQLite queries.
- **Source Context:** Android `SQLiteDatabase` host parameter limit (999 below API 30; 32,766 on API 30+).
- **Evidence:** Passing a large list to `WHERE id IN (:ids)` exceeds SQLite's host parameter limit and throws `SQLiteException: too many SQL variables`.
