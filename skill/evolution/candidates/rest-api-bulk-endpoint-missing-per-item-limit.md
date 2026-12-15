# Candidate: Unbounded Batch API Array Exhausts Server Memory
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Accepting unbounded arrays in batch or bulk API endpoints lets a single request trigger thousands of database queries and exhaust memory; enforce a strict max batch size (such as 100 items) at schema validation.
Source Context: Bulk import or batch mutation API
Evidence: Uncapped array payloads bypass per-request rate limits and cause OOM or database connection pool exhaustion.
