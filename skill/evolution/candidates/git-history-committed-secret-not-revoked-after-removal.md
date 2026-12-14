# Candidate: Removing a Committed Secret in a Follow-Up Commit Without Rotating It

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Deleting an accidentally committed API key in a new `git commit` leaves the key permanently readable in Git history and public repository mirrors. Immediately revoke and rotate the exposed credential first, then scrub history if needed.
Source Context: Developer accidentally committing an API key to Git
Evidence: Automated secret-scraping bots harvest exposed keys within seconds of a push, long before a revert commit lands.
