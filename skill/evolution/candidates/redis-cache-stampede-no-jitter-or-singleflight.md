# Candidate: Synchronized Cache TTL Expiration Triggers Database Stampede

Target: playbooks/technology/software/data/caching-and-search.md
Rule: Assigning an identical fixed TTL to hot cache keys without jitter or request coalescing (`singleflight`) causes all concurrent requests to miss simultaneously on expiration and overwhelm the database. Add random TTL jitter and coalesce concurrent misses.
Source Context: High-traffic API caching hot catalog or config keys in Redis
Evidence: Every 60 minutes, simultaneous cache expirations spike database CPU to 100% for several seconds.
