# Candidate: Unindexed Foreign Key Causes Full Table Scan on Parent Delete

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Defining a `FOREIGN KEY ... ON DELETE CASCADE` (or `RESTRICT`) in PostgreSQL does not automatically create an index on the referencing child column, causing parent `DELETE` or `UPDATE` operations to sequentially scan the child table. Always index foreign-key columns on child tables.
Source Context: Relational PostgreSQL schema with parent-child tables
Evidence: Deleting a single parent row locks and scans millions of child rows when the foreign-key column lacks an index.
