# Candidate: Bot Webhook Secret Token Unverified Impersonation
Target: playbooks/technology/software/backend/bots-and-automation.md
Rule: Accepting incoming HTTP POST requests on bot webhook endpoints without validating header secret tokens allows unauthorized payload injection. Verify secret token headers match configured secret keys on every update.
Source Context: Automated messaging bot webhook handler
Evidence: Bot endpoint processes forged HTTP POST requests from external IPs when secret token header check is missing
