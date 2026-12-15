# Candidate: SQL Leading Wildcard LIKE '%term' Bypasses B-Tree Index

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Querying `WHERE name LIKE '%foo%'` or `ILIKE '%foo%'` with a leading `%` cannot use a standard B-tree index, forcing a full sequential table scan. Use a `GIN` trigram index (`pg_trgm`) or full-text search (`tsvector`) for substring matching.
Source Context: Search bar querying a large PostgreSQL text column
Evidence: Queries with leading `%` degrade from sub-millisecond index scans to multi-second sequential scans as table size grows.
