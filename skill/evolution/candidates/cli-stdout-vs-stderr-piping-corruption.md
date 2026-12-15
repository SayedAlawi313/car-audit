# Candidate: CLI Progress Output on Stdout Breaks Piping
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Printing progress spinners, warnings, or debug banners to `stdout` instead of `stderr` corrupts machine-readable JSON or CSV output when users pipe the CLI; write all diagnostics to `stderr` and reserve `stdout` strictly for primary output.
Source Context: Command-line developer tool output streams
Evidence: Piping CLI `--json` output into `jq` fails whenever human-readable status lines are written to `stdout`.
