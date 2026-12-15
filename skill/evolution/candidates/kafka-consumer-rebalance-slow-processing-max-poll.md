# Candidate: Slow Batch Exceeds max.poll.interval.ms Rebalance
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Processing a message batch longer than `max.poll.interval.ms` triggers a consumer group rebalance and duplicate delivery; bound batch sizes with `max.poll.records` or offload heavy work asynchronously.
Source Context: High-throughput event stream consumer
Evidence: When poll interval expires, the broker evicts the consumer and reassigns its partitions to another instance.
