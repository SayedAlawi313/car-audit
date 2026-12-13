# Room ForeignKey.CASCADE Silent Child Deletion on OnConflictStrategy.REPLACE

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room ForeignKey.CASCADE Silent Child Deletion on OnConflictStrategy.REPLACE]**: Using `@Insert(onConflict = OnConflictStrategy.REPLACE)` on a parent entity with `ForeignKey.CASCADE` executes a `DELETE` followed by an `INSERT`, silently wiping all child rows or throwing `SQLiteConstraintException` (code 787) -> Use `@Upsert` (Room 2.5+) or explicit `UPDATE` instead of `OnConflictStrategy.REPLACE` on parent tables with `CASCADE` foreign keys, and set `deferred = true` when circular references require transaction-commit validation.
- **Source Context:** Generic Android Room ForeignKey runtime audit
- **Evidence:** `@Insert(onConflict = OnConflictStrategy.REPLACE)` on a parent entity with `ForeignKey.CASCADE` executes `DELETE` + `INSERT`, wiping child rows or throwing `SQLiteConstraintException`
