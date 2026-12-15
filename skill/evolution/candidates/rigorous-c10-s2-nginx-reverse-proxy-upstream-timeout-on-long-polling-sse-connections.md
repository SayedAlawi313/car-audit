# Candidate: Nginx Reverse Proxy Upstream Timeout on Long-Polling SSE Connections

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Nginx closing Server-Sent Events (SSE) connections prematurely after 60 seconds due to default `proxy_read_timeout` settings -> Increase `proxy_read_timeout` and disable proxy buffering.
Source Context: Nginx reverse proxy and Server-Sent Events configuration audit
Evidence: SSE connection dropping and reconnecting every minute in production browsers.
