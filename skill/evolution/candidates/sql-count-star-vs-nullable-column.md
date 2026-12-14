# Candidate: SQL COUNT(col) Silently Excludes NULL Rows

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Using `COUNT(column_name)` instead of `COUNT(*)` skips rows where `column_name` is `NULL`, undercounting total records in pagination and analytics queries. Use `COUNT(*)` for row counts and `COUNT(col)` only when intentionally counting non-null values.
Source Context: SQL pagination total-count or reporting query
Evidence: Total page counts mismatch actual table rows whenever optional columns contain `NULL`.
