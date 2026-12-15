# Candidate: Celery Task Queue Message Duplication on Worker Hard Termination

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Killing Celery worker processes with SIGKILL while tasks are executing drops acknowledgment, causing message redelivery and duplicate side effects -> Enable `task_acks_late` and ensure idempotency.
Source Context: Celery distributed task queue reliability audit
Evidence: Duplicate payment processing charges triggered by worker container restarts.
