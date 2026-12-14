# Candidate: Wildcard KMS Decrypt Permission Exposes Cross-Tenant Secrets

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Granting `kms:Decrypt` on `Resource: "*"` to an application IAM role allows any compromised service to decrypt secrets belonging to other environments or tenants. Scope `kms:Decrypt` strictly to the service's dedicated key ARN and encryption context.
Source Context: Cloud IAM policy for microservice secret decryption
Evidence: A compromised dev worker with `kms:Decrypt` on `*` can decrypt production database backups.
