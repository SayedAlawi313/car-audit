# Candidate: SOP Approval Chain Quorum Member Deactivation Deadlock

Target: playbooks/operations-and-logistics/workflows-and-processes/sops-and-approval-chains.md
Rule: When approval chains require N-of-M quorum sign-offs, deactivating an active member account without updating threshold rules locks pending approvals in an unresolvable state; require automated quorum recalculation and fallback routing whenever member accounts are deactivated.
Source Context: Standard operating procedure change management approval workflow
Evidence: Multi-party approval ticket remained locked at 2/3 sign-offs after third reviewer account was deactivated.
