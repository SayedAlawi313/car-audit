# Room Multi-Process Invalidation and Auto-Close Deadlock

- **Target:** `playbooks/technology/software/mobile/offline-first-and-sync.md`
- **Rule:** * **[Room Multi-Process Invalidation and Auto-Close Deadlock]**: Writing to a Room database from a separate Android process without `enableMultiInstanceInvalidation()` silently fails to notify `InvalidationTracker` observers (`Flow`/`LiveData`) in the UI process, while combining `enableMultiInstanceInvalidation()` with `setAutoCloseTimeout()` can trigger `SQLiteDatabaseLockedException` when background invalidation callbacks collide with auto-close -> Enable `enableMultiInstanceInvalidation()` only when multiple processes share the same Room database, and never combine it with `setAutoCloseTimeout()`.
- **Source Context:** Generic Android Room persistence runtime audit
- **Evidence:** Cross-process Room writes without `enableMultiInstanceInvalidation()` leave UI observers stale, while combining it with `setAutoCloseTimeout()` causes `SQLiteDatabaseLockedException` on invalidation callbacks
