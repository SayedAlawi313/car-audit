# Candidate: Terraform State Lock Contention in CI/CD Parallel Pipeline Runs

Target: playbooks/technology/software/infra-and-sre/build-systems-and-packaging.md
Rule: Running parallel Terraform apply pipelines without distributed state locking causes remote state corruption -> Configure DynamoDB state locking with S3 backend.
Source Context: Terraform infrastructure as code pipeline audit
Evidence: Remote state concurrency conflict errors during simultaneous pull request deployments.
