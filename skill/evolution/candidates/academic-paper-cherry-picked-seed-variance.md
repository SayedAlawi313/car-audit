# Candidate: Single-Seed Benchmark Results Hide Variance Across Runs

Target: playbooks/knowledge-and-communication/education-and-academia/academic-papers-and-rebuttals.md
Rule: Reporting a single best-seed run without mean and standard deviation across multiple random seeds exaggerates small improvements that disappear under reproduction. Report mean and standard deviation across at least 3-5 seeds.
Source Context: Experimental research paper evaluating stochastic algorithms
Evidence: Independent reproductions fail to match single-seed headline numbers when variance exceeds the reported margin.
