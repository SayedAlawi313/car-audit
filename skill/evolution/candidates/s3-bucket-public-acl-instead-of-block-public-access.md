# Candidate: S3 Bucket Relies on Object ACLs Without Block Public Access

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Creating an S3 bucket without account- or bucket-level `BlockPublicAccess` enabled allows a single misconfigured `public-read` object ACL or bucket policy to expose private customer exports. Enable `BlockPublicAccess` on all non-public buckets.
Source Context: Cloud object-storage bucket provisioning
Evidence: Automated bucket-auditing tools flag exposed customer backups uploaded with accidental `public-read` ACLs.
