# Candidate: SSE Proxy Response Buffering and Compression Stall

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Enabling HTTP response compression or proxy buffering on Server-Sent Events endpoints causes reverse proxies to buffer streamed text chunks until compression thresholds fill, stalling real-time event delivery. Disable response compression and set X-Accel-Buffering no on stream responses.
Source Context: Server-Sent Events streaming reverse proxy endpoint
Evidence: Realtime web client receives zero event updates until 4KB of streamed text accumulates on proxy server.
