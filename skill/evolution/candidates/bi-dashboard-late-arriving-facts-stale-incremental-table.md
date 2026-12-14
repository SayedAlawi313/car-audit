# Candidate: Incremental BI Models Miss Late-Arriving Event Partitions

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Building an incremental warehouse model with `WHERE event_time > (SELECT MAX(event_time) FROM this)` silently drops mobile or webhook events that arrive hours after their `event_time`. Use a rolling lookback window (e.g., `>= MAX(event_time) - INTERVAL '3 days'`) with `MERGE`.
Source Context: Incremental dbt or SQL warehouse model
Evidence: Offline mobile analytics events synced 24 hours later never appear in daily revenue dashboards.
