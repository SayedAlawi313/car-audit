# Candidate: Dual-Write DB and Broker Without Transactional Outbox
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Publishing a domain event to a message broker inside a database transaction before commit leaks phantom events on rollback or drops events if the broker fails after commit; write events to a transactional outbox table and relay asynchronously.
Source Context: Event-driven order and billing service
Evidence: Dual-writing to two non-XA systems cannot guarantee atomicity when network partitions occur between commit and publish.
