# Candidate: Out-of-Order KYC Webhooks Overwrite Approved Status With Pending

Target: playbooks/business-and-finance/finance-and-economics/accounting-tax-and-fintech-compliance.md
Rule: Applying third-party KYC/AML status webhooks blindly without checking event timestamps or monotonic state transitions allows a delayed `pending` webhook to downgrade an `approved` account. Enforce monotonic state transitions keyed by `updated_at` or `event_sequence`.
Source Context: Fintech onboarding pipeline consuming asynchronous KYC provider webhooks
Evidence: Out-of-order webhook retries revert verified accounts back to `pending`, blocking customer payouts.
