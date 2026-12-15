# Candidate: GitHub Actions Mutable Tag Reference Enables Supply-Chain Compromise

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Referencing third-party GitHub Actions by mutable branch or version tag (`@v3` or `@main`) allows an upstream tag force-push to execute malicious code in your CI pipeline. Pin third-party actions to full 40-character commit SHAs.
Source Context: GitHub Actions CI workflow using community actions
Evidence: Mutable `@vN` tags can be silently repointed by compromised upstream maintainers to exfiltrate repository secrets.
