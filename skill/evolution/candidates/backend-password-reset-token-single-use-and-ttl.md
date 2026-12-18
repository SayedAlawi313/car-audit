# Candidate: Password Reset Tokens Must Expire and Be Single-Use

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Store password-reset tokens hashed, give them a short expiry, and invalidate them immediately after use so an exposed link cannot be replayed later.
Source Context: Account password-reset flow
Evidence: A reset link that remains valid after use or beyond its intended window can be replayed by anyone who later obtains it.
