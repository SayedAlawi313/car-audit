# Candidate: WebSocket Bearer Tokens Leak Through Query Logs

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Do not place bearer tokens in WebSocket handshake query strings because proxies and servers commonly log full URLs; use a short-lived single-use ticket or another explicitly supported secure authentication mechanism.
Source Context: Authenticated WebSocket connection setup
Evidence: Full request URLs may be recorded in proxy and server access logs, exposing query-string credentials to log readers.
