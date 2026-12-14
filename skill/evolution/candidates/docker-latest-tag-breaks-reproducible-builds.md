# Candidate: Unpinned Container Base Image :latest Tag Breaks Reproducibility

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Using `FROM node:latest` or deploying `:latest` image tags in Kubernetes causes non-deterministic builds and prevents `imagePullPolicy: IfNotPresent` from pulling updates. Pin base images and deployments to immutable digests (`@sha256:...`) or explicit semantic versions.
Source Context: Dockerfile and Kubernetes deployment manifest in continuous integration
Evidence: Upstream `:latest` pushes silently introduce breaking OS or runtime changes into otherwise unchanged builds.
