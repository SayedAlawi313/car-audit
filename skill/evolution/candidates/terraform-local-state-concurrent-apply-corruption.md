# Candidate: Terraform Concurrent Apply Without Remote State Locking

Target: skill/playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Running `terraform apply` across CI jobs or engineers without a remote backend that supports state locking causes concurrent writes that corrupt state and duplicate or orphan resources. Configure a remote backend with locking enabled.
Source Context: Infrastructure-as-code pipeline managing shared cloud environments
Evidence: Two simultaneous applies read the same initial state snapshot and overwrite each other's changes, leaving untracked cloud resources.
