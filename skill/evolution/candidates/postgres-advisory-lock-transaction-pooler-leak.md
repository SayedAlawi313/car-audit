# Candidate: PostgreSQL Session Advisory Locks Leak Under Transaction Pooling

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Calling session-level `pg_advisory_lock()` through a transaction-mode pooler (such as PgBouncer) binds the lock to a backend connection that may be reassigned before `pg_advisory_unlock()`. Use `pg_advisory_xact_lock()` or a direct non-pooled connection.
Source Context: Distributed job coordinator using PostgreSQL advisory locks behind PgBouncer
Evidence: Transaction pooling multiplexes client sessions across backends, leaving session advisory locks orphaned until the backend disconnects.
