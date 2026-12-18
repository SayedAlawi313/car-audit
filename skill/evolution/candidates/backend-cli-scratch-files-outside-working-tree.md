# Candidate: Keep CLI Scratch Files Out of the Working Directory

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Write CLI intermediate files to `os.tmpdir()` or another explicit temporary directory and clean them in `finally`; writing into the current working directory dirties user repositories and can fail on read-only mounts.
Source Context: Command-line tool that creates intermediate files
Evidence: Uncleaned scratch files in the current directory appear as user changes and may break automation that expects a clean Git tree.
