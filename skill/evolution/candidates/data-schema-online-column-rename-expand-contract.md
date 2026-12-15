# Candidate: Online Database Schema Column Rename Breaking Change
Target: playbooks/technology/software/data/migrations-and-backups.md
Rule: Renaming database table columns directly in single-step migrations breaks running application instances expecting old column names. Follow expand-contract migration patterns using views or dual-write columns.
Source Context: Zero-downtime database migration runner
Evidence: Active application nodes throw undefined column SQL errors immediately after column rename migration executes
