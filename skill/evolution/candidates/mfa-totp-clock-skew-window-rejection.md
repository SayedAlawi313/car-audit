# Candidate: TOTP MFA Verification Without Clock-Skew Window
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Validating TOTP MFA codes against only the current 30-second step rejects legitimate users whose device clocks drift slightly; allow a +/- 1 step window and enforce single-use per step.
Source Context: Two-factor authentication verification service
Evidence: RFC 6238 recommends a small time-step tolerance window to accommodate client clock drift without weakening security.
