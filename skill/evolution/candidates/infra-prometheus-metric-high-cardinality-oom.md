# Candidate: Prometheus Metric High Cardinality Label Explosion
Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Exporting Prometheus metrics with unbounded dynamic labels like user IDs or request IPs causes TSDB memory exhaustion. Relabel or drop high-cardinality labels before metric ingestion.
Source Context: SRE observability and monitoring agent
Evidence: Prometheus server process crashes with Out-Of-Memory error after metric series count exceeds 5 million
