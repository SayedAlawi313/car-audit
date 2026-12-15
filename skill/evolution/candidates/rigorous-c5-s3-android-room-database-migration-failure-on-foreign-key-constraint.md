# Candidate: Android Room Database Migration Failure on Foreign Key Constraint

Target: playbooks/technology/software/mobile/offline-first-and-sync.md
Rule: Executing complex SQLite table alterations in Room migrations without disabling foreign key checks (`PRAGMA foreign_keys=OFF`) causes constraint violation crashes -> Wrap migration steps in explicit pragma toggles.
Source Context: Android SQLite Room database migration audit
Evidence: App crash during database upgrade with `SQLiteConstraintException: foreign key mismatch`.
