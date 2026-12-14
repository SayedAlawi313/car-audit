# Candidate: Verify Backups With Automated Restore Drills

Target: playbooks/technology/software/infra-and-sre/incident-response-and-dr.md

Rule: Schedule automated restore-and-query verification drills into an isolated environment rather than relying solely on backup job exit codes, because missing WAL archives, expired KMS keys, or silent dump corruption otherwise surface only during a live disaster.

Source Context: technology software infra-and-sre incident-response-and-dr

Evidence: Observed in post-incident reviews where nightly `pg_dump` jobs reported success for months while producing truncated archives due to disk-full pipe errors.
