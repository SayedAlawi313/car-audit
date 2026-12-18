# Candidate: Bound GraphQL Query Depth and Complexity

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Enforce query-depth and complexity limits on public GraphQL endpoints; deeply nested relations can multiply resolver work and database load even when the request is syntactically valid.
Source Context: Public GraphQL API with nested relations
Evidence: A deeply nested query can trigger repeated resolver calls and saturate database CPU.
