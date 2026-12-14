# Candidate: Redis Cache Without maxmemory-policy Fails Writes on OOM

Target: playbooks/technology/software/data/caching-and-search.md
Rule: Running Redis as a cache with the default `noeviction` policy causes all `SET` and `INCR` commands to fail with `OOM command not allowed` once `maxmemory` is reached. Configure `allkeys-lru` or `volatile-lru` for cache instances.
Source Context: Redis instance used for application caching and rate limiting
Evidence: Cache-write errors cascade into HTTP 500s across the API as soon as Redis hits its memory ceiling.
