# Candidate: PyTorch DataLoader With num_workers=0 Starves GPU Compute

Target: playbooks/technology/data-and-science/ml-training-and-feature-stores.md
Rule: Running PyTorch `DataLoader` with the default `num_workers=0` and `pin_memory=False` performs all image/text preprocessing synchronously on the main thread, leaving expensive GPUs idle between batches. Set `num_workers > 0` and `pin_memory=True` for GPU training.
Source Context: Deep learning training loop on GPU instances
Evidence: `nvidia-smi` shows 15% GPU utilization while a single CPU core is pegged at 100% decoding training batches.
