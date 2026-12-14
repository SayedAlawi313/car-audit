# Candidate: Randomizing by Pageview Instead of User Violates Independence

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Bucketing an A/B test at the `pageview_id` or `session_id` level while computing standard errors per event violates independence and underestimates variance, inflating false positives. Bucket by `user_id` (or cluster-robust standard errors) for user-facing changes.
Source Context: Web experimentation platform analyzing per-session metrics
Evidence: Heavy users contribute dozens of correlated observations, artificially shrinking p-values.
