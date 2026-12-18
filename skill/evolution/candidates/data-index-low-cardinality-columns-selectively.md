# Candidate: Avoid Unselective Single-Column Indexes

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Do not assume a standalone B-tree index on a low-cardinality flag will improve reads; confirm selectivity and the query plan, and prefer a justified partial or composite index when it matches the access pattern.
Source Context: Table with a boolean soft-delete flag
Evidence: An index returning a large fraction of rows may be ignored by the planner and still incur write and storage costs.
