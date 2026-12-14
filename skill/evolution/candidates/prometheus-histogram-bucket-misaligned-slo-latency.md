# Candidate: Prometheus Histogram Default Buckets Misaligned With Tail SLOs

Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Using Prometheus's default `[0.005..10]` histogram buckets for sub-100ms or multi-second batch SLOs puts all observations into one bucket, making `histogram_quantile(0.99, ...)` linear-interpolation inaccurate. Define custom buckets bracketing your exact SLO thresholds.
Source Context: Service latency observability and SLO alerting
Evidence: `p99` latency alerts report flat or wildly interpolated values when no bucket boundary exists near the SLO target.
