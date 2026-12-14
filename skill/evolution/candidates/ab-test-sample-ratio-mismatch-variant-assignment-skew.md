# Candidate: A/B Test Sample Ratio Mismatch Variant Assignment Skew

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: When evaluating A/B test variant metrics, ignoring sample ratio mismatches masks underlying assignment pipeline bugs or differential user drop-off; validate observed versus expected sample counts with chi-square tests before calculating treatment effect sizes.
Source Context: Experimentation platform variant assignment and metric calculation engine
Evidence: Statistically significant treatment uplift was invalidated when chi-square test revealed a severe sample ratio mismatch in variant allocation.
