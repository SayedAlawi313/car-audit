# Candidate: Preload Model Weights Before Passing Serving Readiness Probes

Target: playbooks/technology/data-and-science/model-inference-and-serving.md

Rule: Load model weights into memory and run a warmup inference pass before marking the serving container's readiness probe healthy, because lazy-loading on the first live request causes cold-start timeouts and cascading 503 errors during autoscaling.

Source Context: technology data-and-science model-inference-and-serving

Evidence: Observed in GPU inference deployments where newly scaled pods received traffic immediately and timed out while downloading and deserializing model weights.
