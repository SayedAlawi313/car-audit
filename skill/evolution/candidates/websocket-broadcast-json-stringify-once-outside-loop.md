# Candidate: Serializing JSON Inside WebSocket Broadcast Loop
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Calling `JSON.stringify(payload)` inside a `for (const client of clients)` WebSocket broadcast loop burns CPU linearly with room size; serialize the message once before the loop and reuse the buffer.
Source Context: High-frequency WebSocket room broadcast
Evidence: Re-serializing identical payloads for 5,000 connected sockets saturates the single-threaded event loop.
