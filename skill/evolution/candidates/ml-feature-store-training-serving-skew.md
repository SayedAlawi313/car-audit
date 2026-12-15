# Candidate: Training-Serving Skew From Divergent Feature Transformations

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Implementing feature transformations in Python/Pandas for offline training and re-implementing them in SQL or Go for online serving introduces subtle rounding, timezone, or null-handling skew. Share one transformation definition or serve from a unified feature store.
Source Context: Real-time ML scoring pipeline with offline batch training
Evidence: Models with high offline AUC degrade sharply in production when online feature values diverge from training distributions.
