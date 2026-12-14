# Candidate: Cloud OIDC Trust Policy Missing Repository and Branch Sub-Claim Filter

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Configuring an AWS/GCP OIDC trust policy that only checks `aud` or organization without constraining the `sub` claim to exact `repo:org/name:ref:refs/heads/main` allows any branch or fork workflow to assume production roles. Pin `sub` to the exact repo and protected branch.
Source Context: Keyless continuous deployment via GitHub Actions OIDC
Evidence: Broad OIDC trust policies allow unreviewed PR branches to mint production cloud credentials.
