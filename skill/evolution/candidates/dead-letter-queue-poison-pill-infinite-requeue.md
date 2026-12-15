# Candidate: Poison-Pill Message Infinite Requeue Without DLQ
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Re-queuing failed messages unconditionally without a max-receive count or Dead Letter Queue (DLQ) causes poison-pill payloads to loop infinitely and starve healthy jobs; configure a bounded `maxReceiveCount` into a DLQ.
Source Context: Distributed message queue worker pool
Evidence: A single malformed JSON message that crashes consumers on parse will consume 100% of worker capacity if retried forever.
