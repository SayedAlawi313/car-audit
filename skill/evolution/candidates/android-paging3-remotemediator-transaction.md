# Paging 3 RemoteMediator Non-Transactional Refresh Cache Corruption

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Paging 3 RemoteMediator Non-Transactional Refresh Cache Corruption]**: Clearing and inserting cached items and remote keys across separate DAO calls during `LoadType.REFRESH` without `database.withTransaction { ... }` exposes an empty or partially cleared table to `PagingSource` observers, causing UI flicker or broken `APPEND` keys -> Wrap `clearRemoteKeys()`, `clearAll()`, and `insertAll()` inside `database.withTransaction { ... }` and return `MediatorResult.Success(endOfPaginationReached)` atomically.
- **Source Context:** Generic Android Jetpack Paging 3 RemoteMediator runtime audit
- **Evidence:** Non-transactional `LoadType.REFRESH` clearing/inserting exposes intermediate empty/partial tables to `PagingSource`, causing UI flicker and broken `APPEND` keys
