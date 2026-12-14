# Candidate: Evaluating Imbalanced Classifier With Raw Accuracy Masks Minority Failure

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Optimizing or gating a fraud or anomaly classifier on overall `accuracy` when positives are <1% rewards trivial majority-class predictions that miss all positive cases. Evaluate with PR-AUC, F1, or recall at fixed precision.
Source Context: Fraud detection or rare-event ML model evaluation
Evidence: A 99.5% accurate model achieves 0% recall on the target positive class.
