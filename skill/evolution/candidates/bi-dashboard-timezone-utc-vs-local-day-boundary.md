# Candidate: BI Dashboard Mixes UTC Event Dates With Local-Timezone Filters

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Grouping analytics tables by `DATE(timestamp)` in UTC while users filter by local business timezone shifts late-evening transactions into the next day, causing finance-vs-product report mismatches. Store UTC timestamps and convert to the canonical business timezone before truncating to date.
Source Context: Cross-timezone revenue and daily active user BI dashboard
Evidence: Daily revenue totals in the BI dashboard disagree with payment-processor settlement reports by one day's evening volume.
