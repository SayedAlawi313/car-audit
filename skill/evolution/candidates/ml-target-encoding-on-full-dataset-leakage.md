# Candidate: Out-of-Fold Target Encoding Omitted Causes Overfitting Leakage

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Computing high-cardinality categorical target encoding (`mean(y)` per category) across the entire training set before cross-validation leaks the target label into the features and severely overfits rare categories. Compute target encoding strictly out-of-fold with smoothing.
Source Context: Tabular ML feature engineering pipeline
Evidence: Models with unsmoothed full-set target encoding score 0.98 in CV but collapse on unseen production categories.
