# Candidate: Kafka Consumer Group Reset Skips or Replays Backlog

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Deploying a new Kafka `group.id` with `auto.offset.reset=latest` silently skips all existing messages, while `earliest` replays the entire retained topic history. Set `auto.offset.reset` explicitly per consumer contract and test group migration.
Source Context: Event-driven microservice deploying a new Kafka consumer group
Evidence: New consumer groups deployed with `latest` miss messages published during rollout, whereas `earliest` triggers unexpected duplicate-processing spikes.
