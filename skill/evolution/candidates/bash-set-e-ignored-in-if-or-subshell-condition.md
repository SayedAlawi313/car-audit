# Candidate: Bash set -e Silently Disabled Inside Conditionals and OR Lists

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Bash `set -e` (`errexit`) is ignored for any function or command invoked inside an `if` condition, `while` test, or `&&`/`||` list, allowing intermediate errors inside the function to pass silently. Check return codes explicitly instead of relying on `set -e` in conditionals.
Source Context: Shell deployment or CI script using set -e with helper functions
Evidence: Calling `deploy_step || handle_err` disables `errexit` for every command inside `deploy_step`, masking earlier failures.
