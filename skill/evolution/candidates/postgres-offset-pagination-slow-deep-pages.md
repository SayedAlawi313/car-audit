# Candidate: SQL OFFSET Pagination Degrades Linearly on Deep Pages

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Using `LIMIT 20 OFFSET 100000` forces the database to scan and discard 100,000 rows on every page request, causing CPU spikes and timeouts. Use keyset (cursor) pagination with an indexed `(created_at, id)` tuple instead.
Source Context: Paginated API endpoint or admin table over large datasets
Evidence: Query latency grows linearly with page depth under `OFFSET`, whereas keyset pagination stays constant-time.
