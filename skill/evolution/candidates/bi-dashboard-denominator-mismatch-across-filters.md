# Candidate: BI Dashboard Ratio Metrics Sum Percentages Instead of Re-Aggregating

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Pre-computing conversion rates or averages in a materialized table and averaging those percentages across dashboard filters produces Simpson's-paradox errors. Store raw numerator and denominator counts and compute `SUM(num) / SUM(den)` at query time.
Source Context: Executive analytics dashboard with region and date filters
Evidence: Averaging daily conversion rates across unequal traffic days yields misleadingly skewed monthly totals.
