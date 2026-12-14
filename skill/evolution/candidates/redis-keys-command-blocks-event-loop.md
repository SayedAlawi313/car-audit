# Candidate: Replace Redis KEYS With Cursor-Based SCAN in Production

Target: playbooks/technology/software/data/caching-and-search.md

Rule: Use incremental `SCAN` with a bounded `COUNT` rather than `KEYS *` on production Redis instances, because `KEYS` executes in O(N) on the single-threaded event loop and stalls all concurrent cache reads and writes.

Source Context: technology software data caching-and-search

Evidence: Observed in cache-invalidation scripts where `KEYS` over millions of entries froze Redis for several seconds and triggered upstream API timeouts.
