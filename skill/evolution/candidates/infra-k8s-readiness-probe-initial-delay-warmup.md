# Candidate: Kubernetes Pod Readiness Probe Flaky Rolling Update
Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Setting initialDelaySeconds on Kubernetes readiness probes below container application warm-up time marks new pods ready prematurely. Tune initialDelaySeconds and add startupProbe configurations.
Source Context: Cloud container orchestration deployment
Evidence: Rolling deployment drops active HTTP traffic when new pods fail initial requests before database connection pool completes initialization
