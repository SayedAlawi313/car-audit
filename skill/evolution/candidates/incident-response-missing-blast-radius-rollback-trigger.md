# Candidate: Deployment Rollout Lacks Automated Rollback Trigger on Error-Rate Spike

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Deploying canary or rolling releases without automated rollback thresholds on 5xx error rate or p99 latency forces manual intervention while customer errors accumulate. Configure automated canary rollback gates on SLO burn alerts.
Source Context: Progressive delivery and incident-response automation
Evidence: Unattended deploys continue rolling out to 100% of pods despite elevated 5xx rates when no automated rollback trigger is wired.
