# Candidate: Unbounded GraphQL Query Depth Enables DoS
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Exposing a GraphQL endpoint without query depth and complexity limits allows attackers to craft deeply nested cyclic queries that exhaust server CPU and memory; enforce max query depth and cost analysis before execution.
Source Context: Public GraphQL API gateway
Evidence: Cyclic schema relationships like `user -> friends -> user` can expand exponentially in a single request.
