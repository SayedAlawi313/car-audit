# Candidate: Moderation Appeal Audit Log Redaction Leak

Target: playbooks/operations-and-logistics/community-and-moderation/moderation-policies-and-escalation.md
Rule: When surfacing moderation decision appeal logs to flagged users, failing to redact internal moderator notes exposes private moderator usernames and internal risk scores; sanitize all moderation ticket audit trails before displaying user-facing appeal summaries.
Source Context: Online community content moderation ticket and appeal system
Evidence: User appeal portal displayed raw internal moderator comments containing private moderator account handles.
