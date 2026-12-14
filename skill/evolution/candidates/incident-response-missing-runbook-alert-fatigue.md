# Candidate: Paging Alerts Without Actionable Runbook Links Cause Burnout

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Sending on-call pages for noisy symptom alerts (e.g., high CPU) without a linked runbook or customer-impact SLO condition causes alert fatigue and slow incident triage. Page only on actionable SLO burn and attach a runbook URL to every alert.
Source Context: On-call alerting and incident-response rotation
Evidence: Engineers ignore or silence chronic CPU pages, missing real customer-facing outages.
