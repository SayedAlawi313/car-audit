# Candidate: Aggregate Numerators and Denominators Before Dividing in BI

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md

Rule: Compute ratio metrics as `SUM(numerator) / SUM(denominator)` across the selected grain rather than averaging pre-aggregated daily or segment ratios, because averaging ratios weights low-volume buckets equally with high-volume ones and misstates overall KPIs.

Source Context: technology data-and-science analytics-and-bi-dashboards

Evidence: Observed in executive dashboards where averaging daily conversion rates masked weekend traffic drops and produced misleading monthly totals.
