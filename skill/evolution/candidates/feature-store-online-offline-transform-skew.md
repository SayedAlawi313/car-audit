# Candidate: Share Feature Transformation Code Between Offline and Online Paths

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md

Rule: Execute the exact same feature transformation definition for both offline training backfills and online inference lookups rather than maintaining separate SQL and application-code implementations, because divergent null-handling or rounding logic creates silent training-serving skew.

Source Context: technology data-and-science ml-training-and-feature-stores

Evidence: Observed in fraud-scoring models where offline SQL bucketing differed from online Python bucketing on boundary values and degraded live precision.
