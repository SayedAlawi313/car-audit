# Candidate: Gradient Accumulation Without Loss Scaling Multiplies Effective LR

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Accumulating gradients over `N` micro-batches without dividing the loss by `N` (`loss / accum_steps`) sums `N` gradients instead of averaging them, multiplying the effective learning rate by `N` and causing training divergence. Always normalize loss by `accum_steps`.
Source Context: Distributed or memory-constrained deep learning training loop
Evidence: Increasing `gradient_accumulation_steps` from 1 to 8 without scaling loss causes gradient norms to explode.
