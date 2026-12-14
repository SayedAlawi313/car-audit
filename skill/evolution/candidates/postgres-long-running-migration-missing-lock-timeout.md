# Candidate: Schema Migration Without lock_timeout Queues Behind Long Queries

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Running `ALTER TABLE` in PostgreSQL without `SET lock_timeout = '2s'` queues behind an active long-running `SELECT`, which in turn blocks all subsequent reads and writes behind the `ALTER` in the lock queue. Always set `lock_timeout` and `statement_timeout` in migrations.
Source Context: Automated database migration runner in production
Evidence: A single 30-second analytics query causes an `ALTER TABLE` to stall the entire application's connection pool.
