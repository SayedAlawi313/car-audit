# Candidate: CLI Scratch Files in CWD Pollute Git Tree
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Writing intermediate scratch files into the user's current working directory pollutes Git repositories and fails on read-only mounts; write temporary files to `os.tmpdir()` and clean them up in a `finally` block.
Source Context: Local developer CLI tool
Evidence: Uncleaned temp artifacts in working directories trigger false dirty-tree checks in automation.
