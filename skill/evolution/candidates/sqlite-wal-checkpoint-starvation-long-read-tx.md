# Candidate: SQLite WAL Checkpoint Starvation Under Long Read Transactions

Target: skill/playbooks/technology/software/data/databases-and-schemas.md
Rule: Keeping a read transaction open in SQLite WAL mode blocks checkpointing past that reader's snapshot, causing the `-wal` file to grow unboundedly. Keep read transactions short-lived and close prepared statements promptly.
Source Context: Embedded SQLite service with concurrent writers and background readers
Evidence: A single long-lived read cursor prevents `wal_autocheckpoint` from resetting the WAL, degrading read performance and exhausting disk space.
