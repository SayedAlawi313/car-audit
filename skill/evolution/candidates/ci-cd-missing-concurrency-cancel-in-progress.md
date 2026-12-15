# Candidate: Deploy Workflow Without Concurrency Lock Races Out-of-Order Releases

Target: playbooks/technology/software/infra-and-sre/ci-cd-and-deployments.md
Rule: Triggering production deployment jobs on every merge to `main` without a `concurrency` group allows a slower earlier build to finish after a newer build, silently rolling production backward. Configure a per-environment `concurrency` group without canceling in-progress deploys.
Source Context: Continuous deployment pipeline deploying to production
Evidence: Two rapid merges cause the older commit's deploy job to overwrite the newer commit's release.
