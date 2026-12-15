# Candidate: PostgreSQL Connection Pool Exhaustion via Unreleased Advisory Locks

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Failing to release session-level advisory locks (`pg_advisory_lock`) inside transaction error blocks exhausts connection pools -> Use transaction-scoped advisory locks (`pg_advisory_xact_lock`).
Source Context: PostgreSQL backend connection pooling and concurrency audit
Evidence: Database connection pool starvation under high transaction rollback rates.
