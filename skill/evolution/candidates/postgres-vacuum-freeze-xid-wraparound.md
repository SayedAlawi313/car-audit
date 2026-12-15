# Candidate: PostgreSQL Autovacuum Starvation Triggers XID Wraparound Shutdown

Target: skill/playbooks/technology/software/data/databases-and-schemas.md
Rule: Disabling autovacuum or holding long-running transactions prevents PostgreSQL from freezing old transaction IDs (`XID`), eventually forcing an emergency read-only shutdown to prevent wraparound. Keep autovacuum enabled and alert on `age(datfrozenxid)`.
Source Context: High-write PostgreSQL database with long-lived analytical queries
Evidence: When `age(datfrozenxid)` approaches 2 billion transactions, PostgreSQL refuses new writes until manual `VACUUM FREEZE` completes.
