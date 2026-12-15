# Candidate: Terraform State Bucket Without Object Versioning Prevents Recovery

Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Storing `terraform.tfstate` in an S3 or GCS bucket without object versioning enabled leaves no rollback path if a bad `state rm` or manual edit corrupts the state file. Enable bucket versioning and server-side KMS encryption on all state backends.
Source Context: Cloud Terraform remote state backend setup
Evidence: An accidental `terraform state rm` on a production VPC cannot be undone without bucket object versioning.
