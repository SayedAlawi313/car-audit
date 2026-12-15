# Candidate: Docker Compose Volume Permission Mismatch on Mounted Linux User Namespaces

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Container processes running as non-root users failing to write to host-mounted Docker volumes due to UID/GID mismatch -> Align container user ID with host user permissions or use named volumes.
Source Context: Docker Compose volume mounting and user permissions audit
Evidence: Application startup failure with `EACCES: permission denied` on log or data directories.
