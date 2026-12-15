# Candidate: GitHub Actions pull_request_target Executing Untrusted Fork Code

Target: skill/playbooks/technology/software/security/secrets-iam-and-supply-chain.md
Rule: Checking out `github.event.pull_request.head.sha` inside a `pull_request_target` workflow executes untrusted fork code with repository secrets and write tokens. Keep `pull_request_target` workflows strictly isolated from PR head code execution.
Source Context: CI workflow automating PR labeling or build checks for external contributors
Evidence: Running `npm test` or build scripts on an untrusted fork checkout in `pull_request_target` exposes `GITHUB_TOKEN` and deployment secrets to arbitrary PR code.
