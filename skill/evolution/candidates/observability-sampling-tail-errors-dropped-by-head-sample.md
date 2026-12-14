# Candidate: Head-Based 1% Trace Sampling Drops Rare Production Errors

Target: playbooks/technology/software/infra-and-sre/observability-and-alerting.md
Rule: Applying uniform 1% head-based sampling at the ingress gateway discards 99% of error traces and high-latency outliers before the request finishes. Use tail-based sampling in the collector to retain 100% of error and slow traces while sampling healthy traffic.
Source Context: Distributed tracing pipeline in high-volume microservices
Evidence: Engineers investigating a rare 500 error find no trace recorded because the head sampler dropped it at ingress.
