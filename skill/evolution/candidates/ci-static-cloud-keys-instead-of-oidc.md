# Candidate: Replace Static CI Cloud Keys With Short-Lived OIDC Tokens

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md

Rule: Use short-lived OIDC workload identity federation instead of long-lived static cloud IAM access keys in CI pipelines, because static credentials persist across builds and turn any artifact or log leak into permanent account compromise.

Source Context: technology software security secrets-iam-and-supply-chain

Evidence: Observed in deployment pipeline audits where leaked static IAM keys remained valid for months after a single workflow run exposed environment variables.
