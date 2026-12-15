# Candidate: WebSocket Idle Connections Silently Dropped Without Heartbeat

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Leaving WebSocket connections without periodic `ping`/`pong` heartbeats allows reverse proxies and NAT gateways to silently drop idle TCP connections without firing `close` events. Send periodic `ping` frames and close sockets that miss `pong` deadlines.
Source Context: Realtime WebSocket server behind a cloud load balancer
Evidence: Idle clients appear connected on the server until a write fails, while clients never receive new push messages.
