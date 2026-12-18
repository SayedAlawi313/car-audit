# Candidate: Radio Group Missing Fieldset and Legend Context
Target: playbooks/technology/software/frontend/forms-and-checkout-flows.md
Rule: Grouping related radio buttons or checkboxes only with a `<div>` and `<p>` heading leaves screen-reader users without the group question when focusing individual options; wrap groups in `<fieldset>` and `<legend>`.
Source Context: Shipping method or plan selector
Evidence: Screen readers announce the `<legend>` prompt automatically when focus enters the first control in a `<fieldset>`.
