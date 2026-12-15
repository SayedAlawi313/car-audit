# Candidate: Multi-Node WebSocket Handshake Fails Without Sticky Sessions
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Running Socket.IO or multi-step WebSocket handshakes behind a round-robin load balancer without sticky sessions or a pub/sub adapter causes `400` handshake failures; enable sticky sessions or use a Redis pub/sub adapter.
Source Context: Horizontally scaled WebSocket cluster
Evidence: Polling-to-WebSocket upgrade requests land on different backend nodes that lack the initial session ID.
