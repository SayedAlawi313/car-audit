# Candidate: Bound AMQP Consumer Prefetch

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Set a bounded AMQP consumer prefetch count matched to worker concurrency; an unlimited prefetch can push the full backlog into one consumer's memory.
Source Context: AMQP message-queue worker
Evidence: A broker can deliver many unacknowledged messages to one consumer when prefetch is left unlimited, increasing memory pressure.
