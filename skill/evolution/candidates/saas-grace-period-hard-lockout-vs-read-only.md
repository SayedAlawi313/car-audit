# Candidate: Immediate Hard Lockout on First Failed Renewal Payment

Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Immediately suspending tenant access on the first failed card renewal (e.g., expired card or bank fraud hold) causes unnecessary involuntary churn. Provide a 7-14 day dunning grace period with in-app banners and read-only fallback before suspension.
Source Context: B2B SaaS subscription renewal and involuntary churn prevention
Evidence: Up to 30% of failed renewals recover automatically on smart retries when customers are not locked out mid-workflow.
