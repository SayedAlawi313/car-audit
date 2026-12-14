# Candidate: Plain-SQL pg_dump Slows Large Database Restores Single-Threaded

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Dumping large PostgreSQL databases with default plain-SQL `pg_dump > dump.sql` forces single-threaded `psql` restores that take hours during an outage. Use custom directory format (`pg_dump -Fc` or `-Fd`) so `pg_restore -j <N>` can parallelize table and index loads.
Source Context: PostgreSQL logical backup and disaster recovery
Evidence: Restoring a 100 GB plain-SQL dump single-threaded exceeds RTO targets by 4-8x compared to parallel `pg_restore`.
