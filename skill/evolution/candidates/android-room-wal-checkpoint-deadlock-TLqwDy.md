# Room Database Transaction Deadlock During Concurrent WAL Checkpointing
- **Target:** skill/playbooks/technology/software/mobile/offline-first-and-sync.md
- **Rule:** * **[Room Database Transaction Deadlock During Concurrent WAL Checkpointing]**: Using RoomDatabase without proper initialization or lifecycle boundary checks causes runtime instability, state desynchronization, or unhandled exceptions under concurrent operations. -> Ensure strict lifecycle-aware initialization, transactional bounds checking, and defensive fallback handling.
- **Source Context:** Generic Android RoomDatabase runtime audit
- **Evidence:** Heavy concurrent writes during synchronous WAL checkpointing lock SQLite connection pools and freeze main thread queries.
