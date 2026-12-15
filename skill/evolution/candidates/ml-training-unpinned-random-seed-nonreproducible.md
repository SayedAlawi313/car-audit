# Candidate: ML Training Pipeline Without Pinned Random Seeds and Deterministic Ops

Target: skill/playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Running model training without fixing Python, NumPy, and PyTorch/JAX random seeds—and without logging dataset snapshot hashes—makes metric regressions impossible to reproduce. Pin all PRNG seeds and log dataset/code hashes per run.
Source Context: Deep learning model training and evaluation pipeline
Evidence: Re-running the exact same training script produces different validation metrics due to unseeded data shuffling and weight initialization.
