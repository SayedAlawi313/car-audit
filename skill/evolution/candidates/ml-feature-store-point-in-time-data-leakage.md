# Candidate: ML Feature Store Point in Time Data Leakage

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: When joining offline features for ML training dataset generation, fetching the latest feature values without point-in-time time-travel joins leaks future information into training features; enforce entity event-timestamp join constraints in feature pipelines.
Source Context: Machine learning training feature pipeline and feature store engine
Evidence: Training model achieved unrealistically high accuracy during offline evaluation due to future feature value leakage across join timestamps.
