# Candidate: High-Cardinality User or Request IDs in Prometheus Labels

Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Adding unbounded values such as `user_id`, `request_id`, or raw URLs as Prometheus metric labels creates a new time series per unique value, exhausting TSDB memory. Restrict metric labels to bounded enums and record IDs in logs or traces.
Source Context: HTTP service instrumenting request latency or error counters
Evidence: Unbounded label cardinality causes Prometheus memory spikes, slow queries, and OOM kills under normal user growth.
