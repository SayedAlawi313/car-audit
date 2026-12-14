# Candidate: A/B Test Early Stopping on Daily P-Value Peeking Inflates False Positives

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Checking fixed-horizon A/B test p-values daily and stopping as soon as `p < 0.05` inflates the false-positive rate well above 5%. Pre-commit to a fixed sample size or use sequential testing (e.g., alpha spending / mSPRT) for continuous monitoring.
Source Context: Product experimentation platform running online split tests
Evidence: Winners declared early on peeking frequently regress to zero lift in holdout or follow-up experiments.
