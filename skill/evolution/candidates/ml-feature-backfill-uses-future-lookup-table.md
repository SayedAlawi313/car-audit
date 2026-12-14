# Candidate: Offline Feature Backfill Uses Current Dimension State Instead of Point-in-Time

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Joining historical training labels to a mutable user/merchant dimension table without `AS OF` point-in-time joins leaks current attributes (e.g., current churned tier) into past training examples. Use point-in-time-correct joins keyed by `(entity_id, label_timestamp)`.
Source Context: ML feature-store historical backfill pipeline
Evidence: Backfilled training sets achieve suspiciously high validation scores that collapse in live online inference.
