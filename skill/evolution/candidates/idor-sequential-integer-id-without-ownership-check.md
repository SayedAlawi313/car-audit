# Candidate: Sequential IDs Without Tenant Ownership Check Enable IDOR

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Querying records solely by `WHERE id = ?` on `/api/invoices/:id` without scoping to `AND tenant_id = ?` (or `user_id = ?`) allows authenticated users to enumerate and read other tenants' records (IDOR). Always enforce tenant/owner authorization in every data query.
Source Context: Multi-tenant REST API resource endpoint
Evidence: Incrementing `:id` in an authenticated `GET` request returns another customer's invoice.
