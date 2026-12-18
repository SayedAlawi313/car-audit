# Candidate: Queue Visibility Timeout Shorter Than Job Duration

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Set a queue visibility timeout above the job's worst-case processing duration or extend it with heartbeats; otherwise a still-running message can be redelivered and processed concurrently.
Source Context: Asynchronous message-queue worker
Evidence: When a message's visibility window expires before processing finishes, the queue can deliver it to another worker while the first attempt is still running.
