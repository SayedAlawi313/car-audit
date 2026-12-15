# Candidate: Gate Experiment Analysis on Sample Ratio Mismatch Checks

Target: playbooks/technology/data-and-science/ab-testing-and-experimentation.md

Rule: Run an automated chi-square Sample Ratio Mismatch check against the expected traffic allocation before interpreting any experiment metric, because asymmetric telemetry loss or redirect drops invalidate treatment-versus-control comparisons.

Source Context: technology data-and-science ab-testing-and-experimentation

Evidence: Observed in experimentation platforms where a 51/49 assignment skew caused by client-side ad-blocker timing produced spurious conversion lifts.
