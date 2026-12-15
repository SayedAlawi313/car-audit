# Candidate: Data Table Missing Semantic th Scope and Caption
Target: playbooks/technology/software/frontend/design-systems-and-a11y.md
Rule: Rendering data tables with `<div>` grids or `<td>` cells without `<th scope="col">` / `<th scope="row">` and `<caption>` prevents screen readers from announcing column headers per cell; use semantic `<table>` markup with `scope`.
Source Context: Analytics and billing data tables
Evidence: Without `scope` attributes, assistive technologies read cell values in isolation without row or column context.
