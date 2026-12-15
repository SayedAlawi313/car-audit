# Candidate: Interactive CLI Prompt Hangs in Non-TTY CI
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Prompting for confirmation on `stdin` without checking `process.stdin.isTTY` or supporting `--yes` causes automated pipelines to hang indefinitely; detect non-TTY environments and fail fast unless non-interactive flags are provided.
Source Context: Developer CLI destructive confirmation prompt
Evidence: Automated runners attach closed or non-interactive `stdin`, blocking `readline` prompts until job timeout.
