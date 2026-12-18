# Candidate: Make Saga Compensation Actions Idempotent

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Make each saga compensation action idempotent so broker retries cannot repeat side effects such as refunds or reservation releases.
Source Context: Distributed transaction saga with retryable compensation messages
Evidence: A retried compensation message can repeat a refund unless the handler detects an already-applied action.
