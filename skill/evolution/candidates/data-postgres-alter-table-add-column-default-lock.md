# Candidate: Database Schema Migration Exclusive Lock Timeout Stalling
Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing ALTER TABLE ADD COLUMN with volatile default values on large PostgreSQL tables acquires an ACCESS EXCLUSIVE lock stalling queries. Add column as nullable first, fill default values asynchronously, then apply NOT NULL constraint.
Source Context: Production relational database schema migration
Evidence: Database connection pool fills up and application times out during schema migration on high-write table
