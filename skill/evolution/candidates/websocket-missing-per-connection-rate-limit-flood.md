# Candidate: WebSocket Missing Per-Connection Message Rate Limit
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Rate-limiting only the initial HTTP upgrade handshake leaves an open WebSocket vulnerable to message-flooding DoS; enforce a per-connection token-bucket rate limit and max frame size on incoming messages.
Source Context: Public real-time WebSocket server
Evidence: A single authenticated socket can send thousands of frames per second unless throttled per message.
