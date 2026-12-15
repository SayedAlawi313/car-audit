# Candidate: Auto Moderation Regex Backtracking DoS
Target: playbooks/operations-and-logistics/community-and-moderation/auto-moderation-and-filters.md
Rule: Validate regex patterns in auto-moderation filters for catastrophic backtracking before executing against long user-submitted content.
Source Context: Automated chat and forum comment filtering service
Evidence: ReDoS patterns cause CPU spike to 100% and thread pool exhaustion when evaluating crafted strings.
