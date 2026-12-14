# Candidate: A/B Experiment Analyzes Results Without Sample Ratio Mismatch Check

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Analyzing conversion metrics from an A/B test without first running a chi-square Sample Ratio Mismatch (SRM) check on traffic split counts masks bot filtering bugs or redirect losses in one variant. Gate all experiment readouts on a passing SRM test (`p >= 0.001`).
Source Context: Online controlled experiment readout pipeline
Evidence: A 50/50 split showing 48.2% vs 51.8% traffic invalidates all downstream conversion-lift conclusions.
