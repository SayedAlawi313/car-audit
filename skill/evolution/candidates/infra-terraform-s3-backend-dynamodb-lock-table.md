# Candidate: Terraform S3 Remote State Lock Missing LockTable
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Configuring Terraform S3 remote backend without a dynamodb_table lock specification enables concurrent state modifications. Specify dynamodb_table in Terraform backend configuration to enforce state locking.
Source Context: Infrastructure-as-code deployment pipeline
Evidence: Terraform state file becomes corrupted when parallel CI jobs apply infrastructure changes simultaneously
