# Candidate: Double Submit Race Condition
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Disable form submit buttons and show a loading spinner immediately upon interaction to prevent duplicate network requests.
Source Context: Checkout payment form
Evidence: Users clicking Pay rapidly caused multiple identical POST requests.
