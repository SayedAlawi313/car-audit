# Candidate: Employee Onboarding SSO Group Deprovisioning Access Orphan

Target: playbooks/business-and-finance/org-and-governance/employee-onboarding-and-ramps.md
Rule: When automating employee access provisioning through SSO group assignments, failing to map nested group memberships during role changes leaves orphaned permissions active; audit nested directory group assignments during role transitions.
Source Context: Corporate identity and access management employee onboarding workflow
Evidence: Internal security audit discovered transferred employee retained admin access to production databases via nested SSO group.
