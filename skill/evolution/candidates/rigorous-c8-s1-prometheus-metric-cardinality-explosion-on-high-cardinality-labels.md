# Candidate: Prometheus Metric Cardinality Explosion on High-Cardinality Labels

Target: playbooks/technology/software/infra-and-sre/observability-and-logging.md
Rule: Attaching unconstrained user IDs or request UUIDs as Prometheus metric labels causes metric cardinality explosion and OOM crashes -> Restrict labels to bounded categorical values.
Source Context: Prometheus monitoring and telemetry cardinality audit
Evidence: Prometheus timeseries database memory exhaustion and scraping scrape timeouts.
