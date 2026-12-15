# Candidate: Prisma ORM Migration Deadlock During Concurrent Table Index Creation

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Creating indexes concurrently (`CREATE INDEX CONCURRENTLY`) inside Prisma migration transactions throws syntax errors because Prisma wraps migrations in explicit transactions -> Run concurrent index creation outside transactions.
Source Context: Prisma ORM database migration and indexing audit
Evidence: Migration failure with PostgreSQL deadlock or transaction wrapper syntax errors.
