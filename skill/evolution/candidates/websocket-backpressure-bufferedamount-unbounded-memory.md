# Candidate: WebSocket Unbounded Broadcast Memory via Slow Clients
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Calling `ws.send()` in a broadcast loop without checking `ws.bufferedAmount` causes unbounded server memory growth when slow clients stall; monitor `bufferedAmount` and drop or pause slow consumers.
Source Context: Real-time WebSocket pub-sub server
Evidence: Queued frames for stalled TCP sockets accumulate in Node.js heap until the process hits OOM.
