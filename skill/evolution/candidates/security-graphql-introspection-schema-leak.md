# Candidate: GraphQL Production Introspection Exposure
Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Enabling GraphQL introspection queries in production API deployments exposes internal schema types, mutations, and field deprecations to attackers. Disable introspection queries on public production GraphQL gateways.
Source Context: Web application GraphQL API gateway
Evidence: Attacker dumps full backend data schema and internal admin mutation signatures using __schema introspection query
