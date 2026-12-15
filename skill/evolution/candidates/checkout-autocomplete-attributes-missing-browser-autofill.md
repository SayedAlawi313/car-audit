# Candidate: Missing Autocomplete Tokens on Checkout Form Inputs
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Omitting standard `autocomplete` tokens (`cc-number`, `cc-exp`, `postal-code`) on checkout inputs breaks browser and password-manager autofill and increases mobile abandonment; annotate every address and payment field with explicit `autocomplete` attributes.
Source Context: Multi-step checkout and address form
Evidence: Browsers rely on WHATWG `autocomplete` tokens rather than placeholder text to populate saved cards and addresses.
