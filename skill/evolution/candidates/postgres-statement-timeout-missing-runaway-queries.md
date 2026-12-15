# Candidate: Missing PostgreSQL statement_timeout Allows Runaway Queries to Saturate CPU

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Running OLTP database roles without a default `statement_timeout` allows a single unindexed `JOIN` or aborted client query to run for hours and saturate all CPU cores. Set a bounded `statement_timeout` (e.g., 5-30s) on OLTP application roles.
Source Context: Production PostgreSQL database serving web APIs
Evidence: Disconnected client requests leave orphaned long-running queries consuming 100% CPU until manually killed.
