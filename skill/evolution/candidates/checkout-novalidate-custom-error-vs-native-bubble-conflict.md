# Candidate: Missing noValidate Causes Native Bubble Conflict
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Mixing HTML5 `required` attributes with custom JS validation without setting `noValidate` on `<form>` causes native browser tooltips to block custom error summaries; add `noValidate` when rendering custom validation UI.
Source Context: Custom-styled checkout form
Evidence: Browser constraint validation halts the `submit` event before custom validation handlers can run.
