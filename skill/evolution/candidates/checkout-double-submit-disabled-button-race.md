# Candidate: Async Submit Button Disable Allows Double-Click Race
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Disabling a submit button only after an async state update allows rapid double-clicks or Enter-key repeats to fire duplicate payment requests; guard submission synchronously with a ref or in-flight flag.
Source Context: E-commerce checkout payment form
Evidence: React state updates batch asynchronously, leaving a multi-millisecond window where a second click fires before `disabled` renders.
