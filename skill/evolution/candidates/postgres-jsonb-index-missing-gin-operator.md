# Candidate: PostgreSQL B-Tree Index Ignored by JSONB Containment Queries

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Creating a default B-tree index on a PostgreSQL `jsonb` column does not accelerate `@>`, `?`, or `?|`/`?&` containment queries, causing sequential scans. Create a `GIN` index (`USING GIN (col jsonb_path_ops)`) for containment workloads.
Source Context: Document-style metadata queries on PostgreSQL jsonb columns
Evidence: `EXPLAIN ANALYZE` shows `Seq Scan` on `@>` queries despite a standard B-tree index on the `jsonb` column.
