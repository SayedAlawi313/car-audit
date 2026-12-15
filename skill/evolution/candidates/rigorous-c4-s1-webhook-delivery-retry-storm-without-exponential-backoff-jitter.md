# Candidate: Webhook Delivery Retry Storm Without Exponential Backoff Jitter

Target: playbooks/technology/software/backend/realtime-and-websockets.md
Rule: Retrying failed webhook deliveries on fixed intervals overwhelms consumer endpoints during outages -> Implement exponential backoff with randomized jitter.
Source Context: Webhook dispatch and event-driven architecture audit
Evidence: Synchronized retry bursts causing cascading downstream service outages.
