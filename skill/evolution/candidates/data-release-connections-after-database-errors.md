# Candidate: Release Database Connections on Error Paths

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Acquire database connections through scoped context managers or release them in `finally` blocks; exceptions that bypass cleanup can exhaust the pool during bursts of failed requests.
Source Context: Database-backed API request handler
Evidence: A connection held after a validation or query exception remains unavailable to later requests until the pool is exhausted.
