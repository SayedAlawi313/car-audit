# Candidate: Netcode Client Side Prediction Reconciliation Rubberbanding

Target: playbooks/technology/games-and-interactive/multiplayer-netcode-and-lan.md
Rule: When implementing multiplayer client-side prediction, failing to cap maximum unacknowledged input history buffer size causes exponential state reconciliation catch-up spikes during packet burst loss; clamp input prediction buffers to prevent visual rubberbanding.
Source Context: Real-time multiplayer action game client netcode engine
Evidence: High-latency player experienced severe position rubberbanding snaps when unacknowledged input buffer flushed 60 frames of backlog at once.
