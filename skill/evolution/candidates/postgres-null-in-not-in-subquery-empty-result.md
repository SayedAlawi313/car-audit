# Candidate: SQL NOT IN Subquery Returns Empty Set on NULL

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Evaluating `WHERE id NOT IN (SELECT ref_id FROM t)` returns zero rows whenever `t.ref_id` contains even one `NULL` value because `id != NULL` evaluates to `UNKNOWN`. Use `NOT EXISTS` or add `WHERE ref_id IS NOT NULL` inside the subquery.
Source Context: Exclusion query filtering records against a nullable foreign-key column
Evidence: Inserting a single row with a `NULL` reference causes `NOT IN` queries to silently return an empty result set.
