# Candidate: Unbounded LLM KV-Cache Allocation Causes Inference OOM

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Serving LLMs with `max_model_len` set to the full theoretical context without reserving KV-cache headroom allows concurrent long prompts to exhaust GPU VRAM mid-generation. Configure PagedAttention / explicit `gpu_memory_utilization` caps and `max_num_batched_tokens`.
Source Context: Self-hosted LLM inference engine serving concurrent requests
Evidence: Multiple concurrent 32k-token requests trigger `CUDA out of memory` mid-stream, dropping active connections.
