# Candidate: Unbounded Inference Queue Depth Causes P99 Latency Cascading Timeouts

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Allowing an inference server's GPU request queue to grow unboundedly under traffic spikes forces new requests to wait past client timeouts, wasting GPU cycles on already-abandoned requests. Set a strict `max_queue_size` and return `429`/`503` early with `Retry-After`.
Source Context: Real-time ML inference API under burst load
Evidence: Clients time out at 5s while the GPU continues processing 15-second-old queued requests.
