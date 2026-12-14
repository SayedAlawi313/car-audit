# Candidate: Kubernetes HPA Fails to Scale When Container CPU Requests Are Omitted

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Attaching a Kubernetes `HorizontalPodAutoscaler` targeting CPU utilization to a Deployment whose containers omit `resources.requests.cpu` prevents the HPA controller from computing utilization percentages, leaving scaling stuck at `unknown`. Always define `resources.requests.cpu` on autoscaled pods.
Source Context: Kubernetes autoscaling deployment configuration
Evidence: `kubectl describe hpa` reports `unable to get metric cpu: missing request for cpu` while pods saturate.
