# Candidate: Database Backups Never Tested With Automated Restore Drills

Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Taking daily automated database snapshots without periodically running an automated restore into an isolated staging instance leaves silent corruption, missing WAL archives, or wrong KMS permissions undiscovered until an outage. Schedule automated restore drills and verify row counts.
Source Context: Production database backup and disaster-recovery operations
Evidence: Teams discover during a real incident that backup snapshots are empty or un-decryptable by the recovery role.
