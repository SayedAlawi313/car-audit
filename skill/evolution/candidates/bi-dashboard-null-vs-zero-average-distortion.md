# Candidate: Coalescing Missing Telemetry to Zero Distorts BI Averages

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Replacing `NULL` sensor or survey values with `0` (`COALESCE(score, 0)`) before computing `AVG(score)` pulls down the mean and masks missing-data rates. Keep missing values as `NULL` for `AVG()` and track `NULL` rate as a separate data-quality metric.
Source Context: Product analytics or telemetry BI dashboard
Evidence: An outage that drops 30% of telemetry events makes average latency appear 30% faster when `NULL` is coerced to `0`.
