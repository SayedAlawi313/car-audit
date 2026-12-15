# Candidate: CLI Wrapper Leaves Child Processes Orphaned on SIGINT
Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Spawning child processes from a CLI wrapper without forwarding `SIGINT` or `SIGTERM` leaves orphaned background processes running after the user presses Ctrl+C; forward termination signals to child process groups and await exit.
Source Context: Developer CLI process runner
Evidence: Unforwarded signals kill the parent wrapper while detached child servers keep ports bound.
