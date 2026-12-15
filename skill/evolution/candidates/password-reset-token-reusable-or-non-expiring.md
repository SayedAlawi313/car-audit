# Candidate: Password Reset Token Not Invalidated After Use
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Leaving password-reset tokens valid after first use or without a short TTL allows attackers with stale email access to hijack accounts later; hash tokens at rest, enforce a 15-minute TTL, and invalidate immediately on use.
Source Context: Account recovery and password reset flow
Evidence: Single-use enforcement prevents replay of reset links from browser history or email archives.
