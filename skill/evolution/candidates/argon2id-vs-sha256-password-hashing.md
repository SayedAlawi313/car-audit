# Candidate: Fast Digest Password Hashing Enables GPU Cracking
Target: playbooks/technology/software/backend/auth-and-sessions.md
Rule: Hashing user passwords with fast digests like SHA-256 or MD5 enables offline GPU brute-force cracking even with salts; use memory-hard `Argon2id` (or `bcrypt` with cost >= 12) for all password storage.
Source Context: User authentication credential store
Evidence: OWASP Password Storage Cheat Sheet mandates memory-hard KDFs because GPUs compute billions of SHA-256 hashes per second.
