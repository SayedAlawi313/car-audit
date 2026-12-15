# Candidate: Async Approval Webhook Idempotency
Target: skill/playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: Deduplicate incoming approval webhook callbacks using idempotency keys to prevent duplicate execution of multi-step procurement workflows.
Source Context: Enterprise purchase order signoff system
Evidence: Network retries of webhook callbacks trigger dual purchase order issuance and double inventory allocation.
