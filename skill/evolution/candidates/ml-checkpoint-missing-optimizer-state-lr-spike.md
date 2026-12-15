# Candidate: Resuming ML Training Without Optimizer State Causes Loss Spike

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Saving only model weights (`model.state_dict()`) on preemptible/spot training checkpoints without saving optimizer momentum, LR scheduler step, and RNG state causes a sharp loss spike upon resume. Save full training state dicts atomically on every checkpoint.
Source Context: Spot-instance deep learning training job
Evidence: Resumed AdamW runs spike in loss for hundreds of steps when momentum buffers reset to zero.
