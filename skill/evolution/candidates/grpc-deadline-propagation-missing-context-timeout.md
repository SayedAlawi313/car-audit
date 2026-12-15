# Candidate: Missing Request Deadline Propagation Across RPCs
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Making downstream RPC or HTTP calls without propagating the incoming request deadline lets timed-out callers continue burning backend CPU; propagate request deadlines and cap outbound call timeouts to remaining budget.
Source Context: Multi-hop microservice API gateway
Evidence: Without deadline propagation, upstream timeouts leave downstream services executing orphaned expensive queries.
