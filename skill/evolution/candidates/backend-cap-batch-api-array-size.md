# Candidate: Cap Batch API Array Size

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Enforce a maximum item count for batch API arrays during schema validation; an unbounded request can trigger thousands of database operations and exhaust server resources.
Source Context: Bulk create or update API endpoint
Evidence: A single request containing an oversized item array can multiply database work and memory use.
