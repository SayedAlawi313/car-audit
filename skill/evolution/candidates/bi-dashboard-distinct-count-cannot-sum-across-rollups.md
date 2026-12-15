# Candidate: Summing Pre-Aggregated Daily COUNT(DISTINCT) Overcounts Users

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Storing daily `COUNT(DISTINCT user_id)` in a rollup table and summing those daily counts to compute weekly or monthly active users double-counts returning users. Store HyperLogLog (`HLL`) sketches or query distinct IDs at the target granularity.
Source Context: Product analytics BI rollup table for DAU, WAU, and MAU
Evidence: Summing 7 days of DAU produces a WAU number larger than total registered users.
