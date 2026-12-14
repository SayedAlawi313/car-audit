# Candidate: GraphQL Nested Resolvers Trigger N+1 Queries Without DataLoader

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Querying the database inside a nested GraphQL field resolver without request-scoped batching triggers N+1 queries for every list response. Wrap per-entity lookups in a per-request `DataLoader` to batch keys into a single query.
Source Context: GraphQL API server resolving parent-child relationships
Evidence: Fetching a list of 50 parent items executes 51 separate SQL queries instead of 2, saturating database connection pools under load.
