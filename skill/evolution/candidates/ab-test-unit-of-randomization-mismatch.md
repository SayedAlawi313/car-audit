# Candidate: Match Randomization Unit to Outcome Metric Granularity

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md

Rule: Randomize at the user or account level whenever evaluating multi-session retention, LTV, or cross-visit conversion rather than at the pageview or session level, because finer-grained randomization exposes the same user to both variants and violates independence.

Source Context: technology data-and-science ab-testing-and-experimentation

Evidence: Observed in pricing and checkout experiments where session-level bucketing caused returning users to see conflicting variants and contaminated retention metrics.
