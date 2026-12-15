# Candidate: Adding NOT NULL Constraint Directly Locks Production Table

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Running `ALTER TABLE ... ADD CONSTRAINT ... NOT NULL` on a large PostgreSQL table acquires an `ACCESS EXCLUSIVE` lock while scanning every row, blocking all reads and writes. Add a `CHECK (col IS NOT NULL) NOT VALID` constraint, `VALIDATE CONSTRAINT` online, then promote to `NOT NULL`.
Source Context: Zero-downtime PostgreSQL schema migration
Evidence: Direct `NOT NULL` migrations on multi-million-row tables trigger API 504s during deployment.
