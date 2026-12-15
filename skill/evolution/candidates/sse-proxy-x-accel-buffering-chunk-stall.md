# Candidate: SSE Reverse Proxy Buffering Stalls Event Stream
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Reverse proxies buffer `text/event-stream` responses by default, stalling Server-Sent Events until the buffer fills; send `X-Accel-Buffering: no` and `Cache-Control: no-cache` headers on SSE responses.
Source Context: Server-Sent Events streaming endpoint
Evidence: Events appear delayed in batches behind Nginx unless proxy buffering is explicitly disabled per response.
