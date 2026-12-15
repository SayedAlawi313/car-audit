# Candidate: Dependency Lockfile Hash Tampering Supply Chain Attack
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Merging pull requests modifying package lockfile integrity hashes without verifying package checksums against official package registries risks supply chain compromise. Enforce automated lockfile checksum validation in CI.
Source Context: Software supply chain security pipeline
Evidence: Compromised dependency package version is installed when lockfile SHA-512 hash is tampered with in PR
