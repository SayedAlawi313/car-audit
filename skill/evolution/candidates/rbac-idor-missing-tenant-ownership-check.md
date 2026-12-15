# Candidate: Missing Tenant Ownership Check Enables IDOR
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Checking only that a user is authenticated (`req.user`) without verifying resource ownership or tenant ID allows Insecure Direct Object Reference (IDOR) access across accounts; scope every query by `tenant_id` or `owner_id`.
Source Context: Multi-tenant SaaS resource endpoint
Evidence: Sequential or guessed resource IDs in `/api/invoices/:id` expose other tenants' data without ownership scoping.
