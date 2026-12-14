# Candidate: Repository Lacking Private Security Reporting Channel Forces Public CVE Issues

Target: playbooks/operations-and-logistics/community-and-moderation/contributor-and-maintainer-ops.md
Rule: Omitting a `SECURITY.md` file and GitHub Private Vulnerability Reporting leaves researchers with no private channel, forcing them to post zero-day exploits in public GitHub Issues. Enable private vulnerability reporting and document it in `SECURITY.md`.
Source Context: Open-source repository security operations
Evidence: Projects without `SECURITY.md` receive public issue reports containing exploitable PoCs before maintainers can ship a patch.
