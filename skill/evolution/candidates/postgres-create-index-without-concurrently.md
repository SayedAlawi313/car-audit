# Candidate: Build Production Indexes With CONCURRENTLY

Target: playbooks/technology/software/data/migrations-and-backups.md

Rule: Create or drop indexes on live production PostgreSQL tables using `CONCURRENTLY` (outside an explicit transaction block) rather than standard `CREATE INDEX`, because non-concurrent index builds acquire a `SHARE` lock that blocks all writes until completion.

Source Context: technology software data migrations-and-backups

Evidence: Observed in production database outages where a standard `CREATE INDEX` on a multi-million-row orders table stalled all checkout writes for 15 minutes.
