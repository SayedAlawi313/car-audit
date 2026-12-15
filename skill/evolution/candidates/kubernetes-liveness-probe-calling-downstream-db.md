# Candidate: Kubernetes Liveness Probe Checking Downstream Dependencies

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Configuring a Kubernetes `livenessProbe` to query downstream databases or external APIs causes kubelet to kill and restart healthy pods during transient dependency blips. Reserve `livenessProbe` for local process liveness and use `readinessProbe` for dependency checks.
Source Context: Kubernetes microservice deployment with shared /healthz endpoint
Evidence: A brief database failover triggers simultaneous liveness failures across all replicas, turning a transient blip into a full restart storm.
