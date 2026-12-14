# Room Relation Query Without Transaction Annotation
- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room Relation Query Without Transaction Annotation]**: Defining a Room DAO `@Query` returning a POJO with `@Relation` fields without annotating the DAO method with `@Transaction` executes multiple queries outside a single atomic transaction, risking inconsistent snapshots under concurrent writes -> Annotate every `@Relation` DAO query method with `@Transaction`.
- **Source Context:** Generic Android Room @Relation DAO audit
- **Evidence:** Room compiler emits `The return value includes a POJO with a @Relation. It is usually desired to annotate this method with @Transaction` warning, and concurrent writes can cause parent/child mismatch.
