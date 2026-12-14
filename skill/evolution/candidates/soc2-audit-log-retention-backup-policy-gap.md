# Candidate: SOC2 Audit Log Retention Backup Policy Gap

Target: playbooks/business-and-finance/legal-and-risk/compliance-readiness-soc2-gdpr.md
Rule: When configuring cloud audit log storage for SOC 2 Type II compliance audits, retaining logs without enabling object immutability leaves logs vulnerable to unauthorized deletion; enforce Write Once Read Many policies on audit log buckets.
Source Context: SOC 2 compliance readiness audit and cloud audit logging infrastructure
Evidence: Auditor issued a compliance finding because cloud audit logs lacked object lock immutability protections against admin deletion.
