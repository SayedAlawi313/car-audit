# Candidate: Placeholder Text Used Instead of Explicit Label
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Using `placeholder` text instead of an explicit `<label htmlFor>` element disappears as soon as the user types and fails screen-reader labeling; always pair every input with a visible `<label>` or `aria-labelledby`.
Source Context: Compact login and checkout form
Evidence: Placeholders have low default contrast and vanish on input, hurting cognitive and assistive accessibility.
