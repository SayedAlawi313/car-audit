# Room @Relation DAO Queries Missing @Transaction Non-Atomic Reads

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Annotate every Room DAO method that returns a POJO with `@Relation` fields with `@Transaction` so Room executes the parent and child queries atomically.
- **Source Context:** AndroidX Room DAO query methods returning `@Relation` models (all Android API levels).
- **Evidence:** `@Relation` triggers multiple sequential SQLite queries (parent query followed by child queries); without `@Transaction`, concurrent writes between queries produce inconsistent parent-child results.
