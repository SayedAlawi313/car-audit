# Candidate: Fit Preprocessing Transformers Only on Training Splits

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md

Rule: Fit scalers, imputers, tokenizers, and target encoders strictly on the training split and apply them to validation and test splits, because fitting on the full dataset before splitting leaks held-out distribution statistics and overstates offline metrics.

Source Context: technology data-and-science ml-training-and-feature-stores

Evidence: Observed in tabular ML pipelines where global target encoding before cross-validation produced artificially high validation AUC that collapsed in production.
