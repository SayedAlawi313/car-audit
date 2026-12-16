# Candidate: PubSub Fanout Latency
Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Batch WebSocket broadcasts and yield the event loop periodically. Synchronous fanout to 100k clients blocks other I/O.
Source Context: Chat server room broadcast
Evidence: Broadcasting a message to a large room caused a 500ms latency spike for all other requests.
