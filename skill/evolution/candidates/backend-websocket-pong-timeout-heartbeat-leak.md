# Candidate: WebSocket Ping Pong Connection Timeout Leak
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Maintaining WebSocket server connections without active ping-pong heartbeat intervals leaves dead client sockets open indefinitely. Implement a ping interval timer and terminate connections missing pong responses.
Source Context: Real-time notification WebSocket server gateway
Evidence: Server max connection file descriptor limits are exhausted by ghost client sockets after network drops
