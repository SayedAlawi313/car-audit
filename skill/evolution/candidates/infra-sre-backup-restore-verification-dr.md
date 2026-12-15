# Candidate: SRE Disaster Recovery Unverified Backup Restoration
Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md
Rule: Performing automated database backups without running scheduled automated restore verification tests leads to unrecoverable backup corruption. Implement automated monthly backup restoration drills in sandbox environments.
Source Context: SRE incident response and disaster recovery plan
Evidence: Production database restore fails during emergency recovery due to corrupted WAL archive files undetected during backup generation
