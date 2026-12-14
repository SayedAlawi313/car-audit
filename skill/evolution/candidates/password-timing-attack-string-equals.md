# Candidate: Comparing API Keys or HMACs With === Enables Timing Attacks

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Comparing secret tokens, API keys, or webhook HMAC signatures with `===` or `==` short-circuits on the first mismatched byte, leaking characters via response timing. Always use constant-time comparison (`crypto.timingSafeEqual` or `hmac.compare_digest`).
Source Context: API authentication or webhook signature verifier
Evidence: Statistical timing measurements recover secret bytes when non-constant-time string equality is used.
