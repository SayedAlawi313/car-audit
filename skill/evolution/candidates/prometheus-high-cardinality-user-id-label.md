# Candidate: Ban Unbounded High-Cardinality Labels in Prometheus Metrics

Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md

Rule: Never attach unbounded values such as `user_id`, `request_id`, or unparameterized URL paths as Prometheus metric labels, because each unique label combination creates a new time series and causes cardinality explosion and OOM crashes.

Source Context: technology software infra-and-sre observability-and-alerting

Evidence: Observed in production monitoring outages where an HTTP middleware emitted raw request paths as a `path` label and crashed Prometheus.
