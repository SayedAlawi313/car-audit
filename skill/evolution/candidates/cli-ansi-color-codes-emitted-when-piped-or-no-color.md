# Candidate: ANSI Escape Codes Emitted When Piped or NO_COLOR Set
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Emitting ANSI color escape sequences when `stdout` is not a TTY or when `NO_COLOR` is set corrupts log files and downstream parsers; disable color codes when `!process.stdout.isTTY` or `process.env.NO_COLOR` is present.
Source Context: Developer CLI terminal output
Evidence: Piped output containing `\x1b[31m` breaks `grep`, `jq`, and CI log viewers.
