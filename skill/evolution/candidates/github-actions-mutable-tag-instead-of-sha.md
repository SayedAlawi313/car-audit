# Candidate: Pin Third-Party GitHub Actions to Full Commit SHAs

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md

Rule: Pin third-party GitHub Actions to immutable 40-character commit SHAs rather than mutable branch or version tags, because tag-rewriting compromises on upstream repositories silently execute attacker code inside CI runners with secret access.

Source Context: technology software security secrets-iam-and-supply-chain

Evidence: Observed in CI workflow audits where mutable action tags exposed repository secrets when upstream maintainers or compromised accounts moved release tags.
