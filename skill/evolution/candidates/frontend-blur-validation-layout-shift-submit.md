# Candidate: Blur Validation Shifts the Submit Target

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Reserve space for inline validation messages or validate after submit when blur-triggered errors could move the submit target; an error inserted between pointer down and click can make the click miss.
Source Context: Web checkout form with inline validation
Evidence: Blur fires before click; inserting an error message can move the button before the browser dispatches the click.
