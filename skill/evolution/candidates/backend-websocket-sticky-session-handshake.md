# Candidate: Preserve WebSocket Handshake Affinity Across Nodes

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: For multi-step Socket.IO or WebSocket handshakes behind a load balancer, use session affinity or shared pub/sub state so subsequent handshake requests reach a node that can continue the session.
Source Context: Multi-node real-time WebSocket service behind a load balancer
Evidence: A round-robin balancer can route handshake requests to different nodes when the handshake state is local.
