# Candidate: PATCH Null vs Omitted Field Semantics
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Treating `undefined` and `null` identically in `PATCH` handlers either prevents clearing nullable fields or accidentally wipes omitted fields; distinguish absent keys from explicit `null` values in partial update DTOs.
Source Context: RESTful partial resource update endpoint
Evidence: Deserializing JSON into non-optional structs collapses omitted fields to zero-values, causing unintended data loss.
