# Candidate: Read-Replica Routing Breaks Read-Your-Own-Writes Consistency

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Routing a user's immediate `GET` after a `POST`/`PUT` to an asynchronous read replica causes the user to see stale pre-update state whenever replication lag exceeds a few milliseconds. Pin post-write reads to the primary for a short session window or pass the LSN/version token.
Source Context: Web API splitting reads and writes across PostgreSQL primary and replicas
Evidence: Users who update their profile or create a record immediately see a 404 or old data on redirect.
