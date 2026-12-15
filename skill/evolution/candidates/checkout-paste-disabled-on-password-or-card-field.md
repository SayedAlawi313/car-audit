# Candidate: Disabling Paste on Password or Card Fields Breaks Managers
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Blocking `onPaste` on password, OTP, or credit card confirmation fields breaks password managers and increases user error rates; always allow paste on authentication and payment inputs.
Source Context: Login, 2FA, and checkout forms
Evidence: NIST 800-63B explicitly recommends permitting paste in password fields to support password managers.
