# Candidate: Unbounded AMQP Prefetch Count Causes Consumer OOM
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Leaving AMQP consumer `prefetch` (`basicQos`) unbounded (`0`) lets the broker push all queued messages into one consumer's memory at once; set a bounded `prefetchCount` matching worker concurrency.
Source Context: AMQP message broker worker pool
Evidence: Unbounded prefetch starves other workers and triggers consumer OOM crashes during backlog spikes.
