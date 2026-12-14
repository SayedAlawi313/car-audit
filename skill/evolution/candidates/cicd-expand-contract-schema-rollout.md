# Candidate: Use Expand-and-Contract for Backward-Compatible Deploys

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md

Rule: Split breaking schema or API changes into expand-and-contract phases (add new column/endpoint, deploy dual-writing code, backfill, then drop old column in a later release) rather than applying destructive migrations in the same deploy, because rolling updates run old and new code simultaneously.

Source Context: technology software infra-and-sre ci-cd-and-deployments

Evidence: Observed in zero-downtime deployment failures where dropping or renaming a column during rollout caused 500 errors on remaining old-version pods.
