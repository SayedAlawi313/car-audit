# Candidate: Cache Stampede Mutex Lock Timeout Cascade

Target: playbooks/technology/software/data/caching-and-search.md
Rule: When preventing cache stampedes with distributed lock re-computation, setting mutex lock timeouts shorter than DB query execution time causes waiting threads to timeout and launch duplicate DB queries; extend lock TTLs beyond maximum query duration.
Source Context: Distributed cache stampede protection layer and lock manager
Evidence: Database connection pool was exhausted when hundreds of concurrent requests timed out waiting for cache lock and issued duplicate queries.
