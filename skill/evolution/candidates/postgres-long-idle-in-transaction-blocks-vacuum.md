# Candidate: Idle-in-Transaction Sessions Bloat PostgreSQL Tables

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Leaving database connections in `idle in transaction` state (e.g., an unhandled exception before `ROLLBACK`) holds back the global `xmin` horizon, preventing `VACUUM` from reclaiming dead tuples. Set `idle_in_transaction_session_timeout` to automatically terminate abandoned transactions.
Source Context: Web API managing PostgreSQL transactions
Evidence: Table bloat and query latency climb steadily despite active autovacuum when a single worker leaks an uncommitted transaction.
