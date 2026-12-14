# Candidate: Database Migration Dual Write Tombstone Deletion Sync

Target: playbooks/operations-and-logistics/supply-and-delivery/system-migrations-and-cutovers.md
Rule: When executing zero-downtime database migrations with dual-write proxies, failing to propagate deletion events from the primary to secondary database leaves resurrected phantom records; replicate deletion operations explicitly across dual-write targets.
Source Context: Zero-downtime database cutover and dual-write replication proxy
Evidence: Secondary database retained thousands of deleted user records because dual-write proxy only intercepted insert and update queries.
