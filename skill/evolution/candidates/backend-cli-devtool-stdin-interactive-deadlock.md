# Candidate: CLI Developer Tool Interactive STDIN Deadlock
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Invoking external developer tool CLI subcommands in automated scripts without redirecting STDIN causes commands to hang indefinitely waiting for interactive user prompts. Pass non-interactive flags or attach null STDIN pipes.
Source Context: Command-line developer tool executor
Evidence: Automation pipeline script hangs indefinitely when underlying CLI tool prompts for confirmation
