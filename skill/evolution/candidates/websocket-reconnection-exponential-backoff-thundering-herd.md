# Candidate: WebSocket Reconnection Exponential Backoff Thundering Herd

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: When implementing client WebSocket reconnection loops, using fixed exponential backoff without randomized jitter causes synchronized thundering herd connection storms following server restarts; add full jitter to client reconnect delays.
Source Context: Real-time messaging service client WebSocket connection manager
Evidence: Gateway server crashed during restart cycle as 50,000 disconnected clients reconnected simultaneously on exact 5-second intervals.
