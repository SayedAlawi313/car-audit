# Candidate: SaaS Dunning Fixed 24h Retry Window Collision
Target: playbooks/business-and-finance/finance-and-economics/billing-and-dunning-flows.md
Rule: Retrying failed subscription charges at fixed 24-hour intervals hits the same daily bank fraud-check or balance-sweep window; stagger dunning retries across varying hours and local business days.
Source Context: Recurring subscription billing and dunning engine
Evidence: Fixed-interval retries repeatedly fail during nightly batch holds while staggered retries recover involuntary churn.
