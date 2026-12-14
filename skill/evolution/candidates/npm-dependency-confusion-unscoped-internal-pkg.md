# Candidate: Unscoped Internal Package Names Vulnerable to Dependency Confusion

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Publishing internal npm or PyPI packages with unscoped names (e.g., `acme-auth`) without reserving them on public registries allows attackers to publish higher-version packages that CI installs instead. Always use scoped names (`@org/pkg`) and pin private registry routing.
Source Context: Private package registry and CI dependency installation
Evidence: `npm install` or `pip install` with `--extra-index-url` prefers higher-versioned public packages over internal ones.
