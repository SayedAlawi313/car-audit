# Backend JSON BigInt Precision Loss

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Serializing 64-bit integer IDs as standard Number types in JSON API responses truncates precision above 9007199254740991 -> Serialize large IDs as strings or use BigInt-safe parsers on client and server.
Source Context: REST JSON API serialization audit for distributed microservices
Evidence: JavaScript JSON.parse silently rounds integer IDs exceeding Number.MAX_SAFE_INTEGER.
