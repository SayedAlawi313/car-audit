# Candidate: Stateful Production Database Resource Lacks Terraform prevent_destroy

Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Defining production RDS, Cloud SQL, or S3 state buckets in Terraform without `lifecycle { prevent_destroy = true }` allows an accidental rename or refactor to plan and execute a full database deletion. Guard all stateful production resources with `prevent_destroy = true`.
Source Context: Infrastructure-as-code managing stateful cloud databases
Evidence: Refactoring a module path without `moved` blocks triggers a destructive replace plan on the production database.
