# Candidate: Kubernetes Ingress TLS SNI Passthrough Routing Failure
Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Routing encrypted TLS traffic directly to backend pods using NGINX Ingress without enabling ssl-passthrough terminates TLS at the ingress controller. Enable ssl-passthrough on ingress controllers requiring end-to-end TLS encryption.
Source Context: Kubernetes cluster networking and ingress controller
Evidence: Backend pod fails client certificate authentication when NGINX Ingress controller terminates TLS connection prematurely
