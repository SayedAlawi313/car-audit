# Candidate: Constrain Slowly Changing Dimension Joins to Effective Dates

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md

Rule: Join fact tables to Type-2 slowly changing dimensions using the fact timestamp bounded between `valid_from` and `valid_to` (or `is_current = true` for point-in-time views), because an unconstrained natural-key join multiplies fact rows across every historical dimension version.

Source Context: technology data-and-science analytics-and-bi-dashboards

Evidence: Observed in warehouse reporting queries where joining orders to a Type-2 customer table without date bounds double-counted revenue after tier changes.
