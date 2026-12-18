# Candidate: Rate-Limit Messages on Established WebSockets

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Apply per-connection message-rate and frame-size limits after the WebSocket upgrade; limiting only the initial handshake leaves established connections open to message-flooding denial of service.
Source Context: Authenticated WebSocket message handler
Evidence: A connected client can send frames repeatedly without making additional HTTP upgrade requests.
