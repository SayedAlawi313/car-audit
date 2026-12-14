# Paging 3 RemoteMediator Invalidation Race Condition
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Paging 3 RemoteMediator Invalidation Race Condition]**: Using RemoteMediator without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android RemoteMediator runtime audit
- **Evidence:** Triggering manual invalidation during active refresh paging source load causes duplicate network requests and state inconsistency.
