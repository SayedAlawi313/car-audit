# Candidate: Buffer.allocUnsafe() Leaks Uninitialized Process Memory

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Calling `Buffer.allocUnsafe(size)` in Node.js allocates unzeroed memory that may contain stale secrets, tokens, or PII from previous allocations. Use `Buffer.alloc(size)` for zero-filled buffers unless the entire buffer is overwritten before exposure.
Source Context: Node.js binary protocol or file-export service allocating response buffers
Evidence: Returning a partially written `Buffer.allocUnsafe()` slice over HTTP or WebSocket leaks adjacent heap fragments to clients.
