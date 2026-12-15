# Candidate: Enforce Explicit JWT Algorithm Allowlist

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md

Rule: Pin JWT verification to an explicit server-side algorithm allowlist and reject `none` or unexpected symmetric algorithms, because trusting the token header `alg` field enables algorithm-confusion attacks using a public key as an HMAC secret.

Source Context: technology software security appsec-and-threat-modeling

Evidence: Observed in authentication middleware audits where unpinned JWT libraries accepted forged HS256 tokens signed with the server RS256 public key.
