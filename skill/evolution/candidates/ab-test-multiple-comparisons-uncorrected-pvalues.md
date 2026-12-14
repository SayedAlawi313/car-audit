# Candidate: Multi-Variant A/B Test Without Multiple-Comparison Correction

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md
Rule: Testing 10+ metrics or 4+ variants at `p < 0.05` without Bonferroni or Benjamini-Hochberg FDR correction guarantees false-positive winners by chance alone. Apply FDR correction or designate a single primary decision metric.
Source Context: Multi-arm product experimentation readout
Evidence: With 20 tracked metrics, at least one metric shows `p < 0.05` by pure noise 64% of the time.
