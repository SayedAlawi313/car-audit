# Candidate: Enforce Object-Level Authorization on Every Resource Access

Target: playbooks/technology/software/security/appsec-and-threat-modeling.md

Rule: Verify resource ownership or tenant membership on every database query and service-layer handler rather than relying on route-level authentication alone, because missing object-level checks expose other users' records to IDOR enumeration.

Source Context: technology software security appsec-and-threat-modeling

Evidence: Observed in multi-tenant API audits where authenticated users accessed arbitrary customer records by substituting sequential or UUID resource identifiers.
