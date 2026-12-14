# Candidate: Single-Maintainer Release Credentials Create Bus-Factor Lockout

Target: playbooks/operations-and-logistics/community-and-moderation/contributor-and-maintainer-ops.md
Rule: Storing package-registry publishing tokens or domain registrar access under a single maintainer's personal account blocks security patches if that person is unavailable. Use organization-owned registry teams and OIDC trusted publishers.
Source Context: Open-source project release and package-publishing operations
Evidence: Critical CVE releases stall for weeks when the sole maintainer with npm or PyPI publish rights is unreachable.
