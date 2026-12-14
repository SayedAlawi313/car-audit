# Candidate: Use Point-in-Time Joins for Feature Store Backfills

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md

Rule: Join historical training labels to feature tables using point-in-time `ASOF` semantics (`feature_ts <= label_ts`) rather than reading the latest snapshot, because reading current feature values leaks future updates into past training examples.

Source Context: technology data-and-science ml-training-and-feature-stores

Evidence: Observed in churn-prediction backfills where joining against current account-status tables leaked post-churn flags into pre-churn training rows.
