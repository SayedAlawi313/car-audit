# Candidate: Dynamic SQL ORDER BY Column Interpolation Enables SQL Injection

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Interpolating user-controlled sort column names or directions (`ORDER BY ${sortBy} ${dir}`) because SQL parameters cannot bind identifiers enables blind SQL injection. Map sort keys through a strict server-side allowlist dictionary.
Source Context: Paginated table API supporting dynamic sorting
Evidence: Passing `sortBy=(CASE WHEN ...)` into an interpolated `ORDER BY` clause leaks database rows via timing or error-based SQLi.
