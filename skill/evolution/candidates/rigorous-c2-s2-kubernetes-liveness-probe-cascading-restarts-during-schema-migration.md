# Candidate: Kubernetes Liveness Probe Cascading Restarts During Schema Migration

Target: playbooks/technology/software/infra-and-sre/cloud-and-infrastructure.md
Rule: Heavy database schema migrations blocking startup hooks cause Kubernetes liveness probes to kill pods prematurely -> Separate migration jobs from application liveness checks.
Source Context: Kubernetes cluster orchestration and probe lifecycle audit
Evidence: Pod crash loop backoff during rolling deployments with pending schema locks.
