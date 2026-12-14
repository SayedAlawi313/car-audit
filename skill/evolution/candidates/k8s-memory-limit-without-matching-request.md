# Candidate: Match Kubernetes Memory Requests to Limits for Guaranteed QoS

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md

Rule: Set `resources.requests.memory` equal to `resources.limits.memory` for latency-sensitive or stateful pods rather than leaving requests unset or much lower than limits, because memory-overcommitted `Burstable` pods are evicted first under node memory pressure.

Source Context: technology software infra-and-sre containers-and-k8s

Evidence: Observed in Kubernetes clusters where overcommitted worker nodes OOM-killed critical API pods whose memory requests were set to 25% of their limits.
