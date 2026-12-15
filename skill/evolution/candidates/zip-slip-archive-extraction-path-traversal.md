# Candidate: Zip Slip Archive Extraction Path Traversal
Target: playbooks/technology/software/backend/media-and-binary-pipelines.md
Rule: Extracting uploaded `.zip` or `.tar` archives without normalizing entry paths allows `../` entries to overwrite arbitrary files outside the target directory; resolve each entry's canonical path and verify it starts with the destination root.
Source Context: User-uploaded asset bundle extractor
Evidence: Malicious archive entries containing relative parent segments escape naive `path.join(dest, entry.name)` calls.
