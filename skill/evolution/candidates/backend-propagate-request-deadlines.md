# Candidate: Propagate Request Deadlines to Downstream Calls

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Propagate incoming request deadlines across downstream calls and set each timeout to the remaining budget so downstream work stops when the caller's deadline expires.
Source Context: Service making downstream RPC and HTTP calls
Evidence: Without deadline propagation, a downstream query can keep consuming resources after the upstream caller has timed out.
