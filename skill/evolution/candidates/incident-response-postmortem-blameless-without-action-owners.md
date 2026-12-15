# Candidate: Incident Postmortem Without Assigned Action Owners Repeats Outages

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Writing a blameless postmortem with generic recommendations ("improve monitoring") but no single-threaded owner, tracking ticket, or due date allows the exact same root cause to recur months later. Assign a named owner and tracked ticket to every P0/P1 remediation item.
Source Context: Production incident postmortem review process
Evidence: Repeat outages occur when postmortem action items sit unassigned in wiki documents.
