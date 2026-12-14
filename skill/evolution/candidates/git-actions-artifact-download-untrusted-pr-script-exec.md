# Candidate: Privileged Workflow Consuming Untrusted PR Artifacts Executes Arbitrary Code

Target: playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Downloading build artifacts uploaded by a `pull_request` workflow into a privileged `workflow_run` job and executing scripts or binaries from them gives fork PRs access to repository secrets. Treat downloaded PR artifacts as untrusted data and never execute them in privileged workflows.
Source Context: Two-stage GitHub Actions workflow using workflow_run
Evidence: A fork PR modifying a test binary or script inside an uploaded artifact achieves code execution in the `workflow_run` context.
