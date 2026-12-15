# Candidate: Missing PodDisruptionBudget Allows Voluntary Node Drain Outage

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Running stateless or quorum services in Kubernetes without a `PodDisruptionBudget` (`minAvailable` or `maxUnavailable`) allows cluster-autoscaler scale-downs or node upgrades to evict all replicas simultaneously. Define a `PodDisruptionBudget` for every multi-replica service.
Source Context: Production Kubernetes cluster undergoing node maintenance
Evidence: A routine node-pool upgrade drains two nodes at once and takes down all replicas of a critical API.
