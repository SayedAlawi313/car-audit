# Candidate: Untagged Cloud Resources Break FinOps Cost Allocation

Target: playbooks/business-and-finance/finance-and-economics/budgeting-and-cost-allocation.md
Rule: Provisioning cloud compute, storage, or databases without mandatory `owner`, `env`, and `cost_center` tags leaves large portions of monthly spend unattributable. Enforce tag policies at IaC/admission time and alert on untagged spend.
Source Context: Multi-team cloud FinOps chargeback and budgeting process
Evidence: Unallocated "other" cloud spend grows silently until finance audits cannot identify which product team owns orphaned clusters.
