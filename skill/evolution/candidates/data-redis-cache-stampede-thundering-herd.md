# Candidate: Redis Cache Stampede Thundering Herd Spike
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Evicting popular cache keys without probabilistic early expiration or mutual exclusion locking triggers database thundering herd spikes. Implement probabilistic early expiration or mutex locks during cache re-computation.
Source Context: High-traffic cache invalidation manager
Evidence: Database CPU spikes to 100 percent when hot cache key expires causing thousands of concurrent backend queries
