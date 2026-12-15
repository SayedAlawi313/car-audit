# Candidate: Non-Idempotent Saga Compensation Causes Double Refund
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Implementing saga rollback or compensation steps (such as refunding a reservation) without idempotency causes duplicate refunds when a compensation message is retried; make every compensating action idempotent.
Source Context: Distributed saga orchestrator
Evidence: At-least-once delivery applies to compensating transactions just as it does to forward steps.
