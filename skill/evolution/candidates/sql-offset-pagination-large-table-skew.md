# Candidate: Replace Deep OFFSET Pagination With Keyset Cursors

Target: playbooks/technology/software/data/databases-and-schemas.md

Rule: Use keyset (seek) pagination on an indexed monotonic column tuple rather than `LIMIT ... OFFSET` for large or actively written tables, because deep `OFFSET` scans and discards all preceding rows and duplicates or skips items when rows are inserted concurrently.

Source Context: technology software data databases-and-schemas

Evidence: Observed in production PostgreSQL APIs where `OFFSET 100000` queries caused multi-second CPU spikes and missed records during live ingestion.
