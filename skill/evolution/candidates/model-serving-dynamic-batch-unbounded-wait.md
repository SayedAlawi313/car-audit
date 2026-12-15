# Candidate: Bound Dynamic Batching Queue Delay and Batch Size

Target: playbooks/technology/data-and-science/model-inference-and-serving.md

Rule: Configure both a strict maximum queue-wait timeout (`max_batch_delay`) and a hard `max_batch_size` on dynamic inference batchers, because unbounded batching stalls low-traffic requests waiting for a full batch and causes p99 latency spikes.

Source Context: technology data-and-science model-inference-and-serving

Evidence: Observed in Triton and TorchServe deployments where missing `max_queue_delay` caused off-peak requests to wait several seconds before inference began.
