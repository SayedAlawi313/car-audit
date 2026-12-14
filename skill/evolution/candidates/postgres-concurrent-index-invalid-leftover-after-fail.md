# Candidate: Failed CREATE INDEX CONCURRENTLY Leaves INVALID Index Behind

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: When `CREATE INDEX CONCURRENTLY` fails due to a deadlock or unique-constraint violation, PostgreSQL leaves an `INVALID` index behind that still slows down writes without serving queries. Check `pg_index.indisvalid = false` and `DROP INDEX CONCURRENTLY` before retrying.
Source Context: Zero-downtime PostgreSQL index migration
Evidence: Retrying a failed concurrent index creation fails with `relation already exists` until the `INVALID` index is dropped.
