# Candidate: Docker Shell-Form CMD Swallows SIGTERM

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Using shell form (`CMD node server.js`) wraps the process in `/bin/sh -c`, which does not forward `SIGTERM` to the child process on `docker stop` or pod eviction. Use exec form (`CMD ["node", "server.js"]`) or an init wrapper like `tini`.
Source Context: Containerized microservice deployment on Docker / Kubernetes
Evidence: Shell-form PID 1 ignores `SIGTERM`, causing containers to hang for the full 10-30s grace period before receiving `SIGKILL` without running shutdown hooks.
