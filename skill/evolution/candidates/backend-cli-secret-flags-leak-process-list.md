# Candidate: Secret CLI Flags Leak Through Process Listings

Target: playbooks/technology/software/backend/cli-and-developer-tools.md
Rule: Do not accept passwords or API keys as command-line flags because process listings and shell history can expose them; read secrets from a protected file, standard input, or a credential store.
Source Context: Command-line tool that authenticates to an API
Evidence: Command-line arguments may be visible to local process-inspection tools and can be retained in shell history.
