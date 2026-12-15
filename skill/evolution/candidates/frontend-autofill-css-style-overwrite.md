# Candidate: Web Input Autofill Browser Style Injection Overwrite
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Browsers auto-filling saved form inputs inject user-agent background styles that override custom design system theme colors. Override autofill styling using box-shadow inset or transition delay CSS rules.
Source Context: Web form design system input field
Evidence: Input field background turns bright yellow or blue when browser autofill populates saved credentials
