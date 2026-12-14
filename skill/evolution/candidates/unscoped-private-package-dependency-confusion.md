# Candidate: Scope Private Packages to Prevent Dependency Confusion

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md

Rule: Bind internal packages to an explicit registry scope or private-only index configuration rather than mixing public and private registries without scope pinning, because unscoped package names allow attackers to publish higher-versioned public packages that override internal dependencies.

Source Context: technology software security secrets-iam-and-supply-chain

Evidence: Observed in build-pipeline audits where package managers resolved internal library names from public registries after a higher semver was published externally.
