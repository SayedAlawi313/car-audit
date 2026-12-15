# Candidate: Fixed-Batch Inference Server OOMs on Long-Sequence Inputs

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Serving transformer models with a fixed `max_batch_size` without capping total tokens per batch allows a batch of maximum-length sequences to exceed GPU VRAM and crash with OOM. Enforce a token-budget cap (`max_batch_tokens`) and dynamic batching.
Source Context: GPU model-serving endpoint for variable-length text inputs
Evidence: Short-prompt load tests pass, but concurrent long-document requests trigger `CUDA out of memory`.
