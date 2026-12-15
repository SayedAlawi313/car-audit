# Candidate: Serverless Functions Exhaust PostgreSQL max_connections

Target: playbooks/technology/software/data/databases-and-schemas.md
Rule: Opening direct TCP PostgreSQL connections from autoscaling serverless functions without an external connection pooler (such as PgBouncer or RDS Proxy) exhausts `max_connections` during traffic bursts. Route serverless DB traffic through a managed pooler.
Source Context: Serverless API functions querying PostgreSQL
Evidence: Traffic spikes spin up hundreds of concurrent function instances, each opening a new DB connection until PostgreSQL rejects clients with `too many clients already`.
