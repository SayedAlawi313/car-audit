# Candidate: Serialize WebSocket Broadcast Payloads Once

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Serialize a broadcast payload once before iterating over WebSocket clients and reuse the result; serializing the same object per client repeats work in proportion to room size.
Source Context: WebSocket server broadcasting to a room
Evidence: Repeated serialization adds CPU work for every connected client even when each receives identical content.
