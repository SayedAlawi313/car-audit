# Candidate: SQL LIKE Wildcard Injection via Unescaped Percent and Underscore

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Binding unescaped user input to a SQL `LIKE` or `ILIKE` parameter still interprets `%` and `_` as wildcards, causing unintended matches or full-table-scan DoS. Escape `\`, `%`, and `_` before binding and specify `ESCAPE '\'`.
Source Context: Search endpoint using parameterized SQL LIKE queries
Evidence: Passing `%` or `____` as a bound parameter matches all rows or forces expensive pattern scans despite SQL parameterization.
