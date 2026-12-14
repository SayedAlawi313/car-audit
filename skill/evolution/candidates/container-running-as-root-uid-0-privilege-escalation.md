# Candidate: Container Running as Root UID 0 Amplifies Breakout Risk

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Running application containers as the default `root` user (`UID 0`) without `USER nonroot` or `runAsNonRoot: true` gives any container-escape or RCE exploit root-level capabilities on the container filesystem. Set an explicit non-root `USER` in the Dockerfile and enforce `runAsNonRoot: true` in Kubernetes.
Source Context: Production container image and Kubernetes pod security context
Evidence: Security admission controllers reject pods lacking `runAsNonRoot: true`, and RCEs gain write access to system binaries.
