# Candidate: GitHub Actions Pull Request Target Secret Exfiltration
Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Using pull_request_target triggers in GitHub Actions workflows while checking out unverified fork code exposes repository secrets. Checkout base repository code or run untrusted PR code in isolated environments.
Source Context: CI/CD GitHub Actions automation workflow
Evidence: Repository secrets are leaked when malicious pull request modifies build script executed under pull_request_target trigger
