# Candidate: Running VACUUM FULL on Live Production Table Causes Outage

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Executing `VACUUM FULL` on a bloated production PostgreSQL table acquires an `ACCESS EXCLUSIVE` lock for the entire table rewrite, blocking all reads and writes for minutes or hours. Use `pg_repack` or online partitioning to reclaim disk space without downtime.
Source Context: Production PostgreSQL disk-space reclamation
Evidence: Running `VACUUM FULL` on a 200 GB table during business hours takes down the entire API.
