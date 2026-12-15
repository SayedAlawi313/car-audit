# Candidate: GraphQL N+1 Query Explosion via Deferred Field Resolution

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Resolving nested relational fields without DataLoader batching in GraphQL resolvers triggers exponential database queries -> Implement DataLoader request batching and caching.
Source Context: GraphQL API performance and data-fetching audit
Evidence: Database CPU spike and 5000+ individual SQL queries executed for a single GraphQL request.
