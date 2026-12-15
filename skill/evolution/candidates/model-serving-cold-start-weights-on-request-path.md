# Candidate: Lazy Model Weight Loading on First Request Causes Autoscaler Timeouts

Target: playbooks/technology/data-and-science/model-inference-and-serving.md
Rule: Downloading or loading multi-gigabyte model weights lazily on the first inference request instead of during container startup/readinessProbe causes autoscaled replicas to fail health checks and drop live traffic. Pre-load weights before marking the pod ready.
Source Context: Autoscaled GPU model-inference service
Evidence: Traffic spikes trigger new pods that time out 504 on their first requests while loading weights into VRAM.
