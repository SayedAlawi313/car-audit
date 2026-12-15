# Candidate: Kubernetes Pods Without Memory Requests/Limits Trigger Node OOMKills

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Deploying Kubernetes pods without `resources.requests.memory` and `resources.limits.memory` places them in the `BestEffort` QoS class, causing kubelet to evict them first—or let a single leaky pod OOMKill neighboring node workloads. Set explicit memory requests and limits on every container.
Source Context: Production Kubernetes cluster running multi-tenant workloads
Evidence: Memory-leaking `BestEffort` pods exhaust node RAM and trigger kernel OOMKiller across co-located pods.
