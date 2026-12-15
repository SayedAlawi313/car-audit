# Candidate: CLI Interactive Prompt TTY Stdin Pipe Hang

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: When building command-line developer tools, attempting to read interactive user prompts without checking TTY status causes non-interactive automated scripts to hang indefinitely; fallback to default flags when stdin is piped.
Source Context: Developer CLI tool argument parser and interactive prompt engine
Evidence: Automation script hung indefinitely in continuous integration build step because CLI tool waited for interactive keyboard input.
