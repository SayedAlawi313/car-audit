# Candidate: OTP Input Missing autocomplete="one-time-code"
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Omitting `autoComplete="one-time-code"` on SMS or email verification code inputs prevents iOS and Android browsers from auto-suggesting incoming OTPs; add `autoComplete="one-time-code"` and `inputMode="numeric"`.
Source Context: Two-factor authentication and checkout verification
Evidence: Mobile OSes surface SMS verification codes above the keyboard only when `one-time-code` is declared.
