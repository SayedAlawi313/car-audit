# Candidate: Allow Bounded TOTP Clock Skew

Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Allow a bounded TOTP time-step tolerance, typically one 30-second step on either side, so small device-clock drift does not reject legitimate codes; enforce replay protection separately.
Source Context: Time-based one-time-password MFA verification
Evidence: RFC 6238 permits a small validation window to accommodate transmission delay and clock drift.
