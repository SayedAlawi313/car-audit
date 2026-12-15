# Candidate: 64-Bit Integer IDs Truncated in JSON Numbers
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Returning 64-bit integer IDs (such as Snowflake IDs) as JSON numbers causes JavaScript clients to silently round digits beyond `Number.MAX_SAFE_INTEGER`; serialize 64-bit identifiers as strings in JSON APIs.
Source Context: Public JSON REST or GraphQL API
Evidence: IEEE 754 double-precision floats lose integer precision above `9007199254740991`, corrupting entity lookups.
