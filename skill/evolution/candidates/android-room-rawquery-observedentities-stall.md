# Room @RawQuery Missing observedEntities Silent Flow/LiveData Stall

- **Target:** playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** Specify `observedEntities` on `@RawQuery` DAO methods whenever the return type is `Flow` or `LiveData`, listing every table whose mutations should trigger re-emission.
- **Source Context:** AndroidX Room DAO methods annotated with `@RawQuery` returning reactive streams (all Android API levels).
- **Evidence:** Without `observedEntities`, Room cannot infer which tables a `SupportSQLiteQuery` reads, so `InvalidationTracker` never notifies the query and `Flow`/`LiveData` observers silently stop receiving updates after the initial emission.
