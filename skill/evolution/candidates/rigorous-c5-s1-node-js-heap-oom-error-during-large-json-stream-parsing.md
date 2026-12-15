# Candidate: Node.js Heap OOM Error During Large JSON Stream Parsing

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Parsing multi-gigabyte JSON payloads with `JSON.parse()` consumes excessive V8 heap memory -> Use streaming JSON parsers (`stream-json`).
Source Context: Node.js backend memory management and data ingestion audit
Evidence: Application crash with `JavaScript heap out of memory` fatal error.
