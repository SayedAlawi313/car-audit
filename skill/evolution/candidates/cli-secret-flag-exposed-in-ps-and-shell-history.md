# Candidate: CLI Secret Flags Expose Credentials in Process List
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Accepting API keys or passwords via CLI flags like `--token=secret` exposes credentials in `ps aux` process listings and shell history; read secrets from environment variables, `stdin`, or a credential file with `0600` permissions.
Source Context: Developer CLI authentication command
Evidence: Command-line arguments are world-readable in `/proc/<pid>/cmdline` on multi-user systems.
