# Candidate: Kubernetes Pod Terminates Before Endpoint Removal Without preStop Sleep

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Sending `SIGTERM` to a Kubernetes pod happens in parallel with `kube-proxy` and Ingress endpoint removal, so an app that closes its listening socket immediately drops in-flight requests with `502`. Add a 5-second `preStop` sleep before draining connections.
Source Context: Zero-downtime rolling deployment on Kubernetes
Evidence: Rolling updates briefly return `502 Bad Gateway` for requests routed to terminating pods before endpoints propagate.
