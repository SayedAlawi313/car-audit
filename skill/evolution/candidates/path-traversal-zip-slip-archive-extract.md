# Candidate: Archive Extraction Without Path-Traversal Check (Zip Slip)

Target: skill/playbooks/technology/software/security/appsec-and-threat-modeling.md
Rule: Extracting `.zip` or `.tar` archives by joining entry filenames directly to the destination directory allows `../../` entries (Zip Slip) to overwrite arbitrary files on disk. Canonicalize each resolved path and verify it starts with the target directory prefix.
Source Context: Backend file-upload or plugin-archive extractor
Evidence: A crafted archive containing `../../.ssh/authorized_keys` writes outside the extraction sandbox.
