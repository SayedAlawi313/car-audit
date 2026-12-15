# Candidate: Non-Constant-Time Secret Comparison Leaks Timing
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Comparing API keys, HMACs, or reset tokens with `===` leaks secret prefix bytes via response-time side channels; use `crypto.timingSafeEqual` on equal-length buffers.
Source Context: Webhook or API key verification middleware
Evidence: Standard string equality short-circuits on the first mismatched byte, enabling statistical timing attacks.
