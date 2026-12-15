# Candidate: No Code Webhook Trigger Infinite Loop Rate Limit Exhaustion

Target: playbooks/operations-and-logistics/workflows-and-processes/no-code-automations-and-zaps.md
Rule: When configuring bi-directional no-code webhook integrations between two SaaS platforms, updating record fields on webhook receipt without mutation flags triggers endless recursive webhook loops; tag automated webhook edits with origin suppression headers.
Source Context: No-code workflow integration connecting CRM and customer support desk
Evidence: Zapier quota was exhausted within minutes when record sync updated timestamp, re-triggering opposing webhook.
