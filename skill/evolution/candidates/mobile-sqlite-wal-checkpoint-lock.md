# Mobile SQLite WAL Checkpoint Lock

Target: playbooks/technology/software/mobile/offline-first-and-sync.md
Rule: Long-running read transactions on SQLite databases in WAL mode prevent checkpoint truncation, causing the -wal journal file to grow indefinitely -> Keep read transactions short and explicit, or configure WAL checkpoints.
Source Context: Mobile client local database storage and synchronization audit
Evidence: Unclosed read cursor keeps WAL shared memory locked, causing disk usage expansion on low-storage mobile devices.
