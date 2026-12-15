# Candidate: Fetch AbortSignal.timeout Unconsumed Body Socket Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Catching `TimeoutError` from `AbortSignal.timeout(ms)` without canceling or draining an opened `Response.body` stream leaks underlying sockets; always call `res.body?.cancel()` on early exit and handle `TimeoutError`.
Source Context: Node.js HTTP client service integration
Evidence: Unconsumed `fetch` response streams retain keep-alive connections until garbage collection or pool exhaustion.
