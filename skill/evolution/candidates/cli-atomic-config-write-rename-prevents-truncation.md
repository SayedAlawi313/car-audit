# Candidate: Non-Atomic CLI Config Write Truncates on Crash
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Writing directly to a CLI config file with `fs.writeFileSync` truncates the file before flushing, leaving a corrupt 0-byte config if the process is killed; write to a temporary file in the same directory and atomically `rename` it into place.
Source Context: Local CLI configuration persistence
Evidence: `SIGINT` or disk-full errors mid-write leave truncated JSON/YAML files that break subsequent CLI invocations.
