# Candidate: Disable Native Bubbles When Using Custom Form Validation

Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Set `noValidate` on forms that replace native validation with a custom error summary; otherwise browser constraint-validation bubbles can block the custom error flow.
Source Context: Checkout form with custom client-side validation
Evidence: Native constraint validation can prevent the submit handler from running and show a browser tooltip instead of the application's error summary.
