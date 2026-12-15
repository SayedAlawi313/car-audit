# Candidate: Docker Multi-Stage Build Cache Invalidation on Secret Injection

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Passing build secrets via `ARG` instead of `RUN --mount=type=secret` caches sensitive tokens in intermediate image layers -> Use BuildKit secret mounts.
Source Context: Docker container packaging and build pipeline audit
Evidence: Sensitive API tokens exposed in image layer inspection (`docker history`).
