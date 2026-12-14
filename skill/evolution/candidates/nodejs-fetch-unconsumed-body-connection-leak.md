# Candidate: Node.js fetch() Unconsumed Response Body Connection Leak

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Returning early after checking `res.ok` or `res.status` in Node.js `fetch()` without consuming or canceling `res.body` leaves the underlying socket open. Always call `await res.body?.cancel()` or read the body (`res.text()` / `res.json()`) on all branches.
Source Context: Backend HTTP client / webhook health-check service on Node.js 18+
Evidence: Unconsumed `fetch()` response bodies in Undici hold pooled connections until GC or idle timeout, causing socket exhaustion under high request rates.
