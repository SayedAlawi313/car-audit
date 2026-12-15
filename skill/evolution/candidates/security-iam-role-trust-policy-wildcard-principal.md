# Candidate: IAM Role Trust Policy Wildcard Principal Escalation
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Defining AWS IAM role trust policies with Principal wildcard star without sts:ExternalId or aws:PrincipalOrgID conditions allows cross-account role assumption attacks. Restrict Principal ARNs and require ExternalId.
Source Context: Cloud IAM security infrastructure
Evidence: External AWS account assumes internal IAM role due to unconstrained Principal star wildcard in assume role trust policy
