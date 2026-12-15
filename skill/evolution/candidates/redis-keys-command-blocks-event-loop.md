# Candidate: Redis KEYS Command Blocks Single-Threaded Event Loop

Target: playbooks/technology/software/data/caching-and-search.md
Rule: Executing `KEYS` on a production Redis instance blocks the single-threaded event loop for O(N) keyspace size, stalling all clients and triggering health-check timeouts. Use incremental `SCAN` cursor iteration instead.
Source Context: Cache invalidation or key-cleanup job running against production Redis
Evidence: Running `KEYS prefix:*` on millions of keys freezes Redis for hundreds of milliseconds to seconds, causing cascading client timeouts.
