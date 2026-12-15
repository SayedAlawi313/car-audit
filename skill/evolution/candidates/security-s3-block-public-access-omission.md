# Candidate: S3 Bucket Public Access Block Omission
Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Provisioning cloud S3 storage buckets without enabling BlockPublicAccess settings exposes bucket objects to public web indexing. Enforce account-level BlockPublicAccess configuration on all S3 buckets.
Source Context: Cloud Infrastructure S3 storage policy
Evidence: S3 bucket objects become publicly accessible over HTTP when ACL settings permit public read access
