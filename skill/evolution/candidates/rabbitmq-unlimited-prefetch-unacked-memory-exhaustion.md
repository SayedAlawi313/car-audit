# Candidate: RabbitMQ Unlimited Prefetch Causes Unacked Message Memory Exhaustion

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting AMQP prefetch count to 0 (unlimited) causes workers to load unbounded unacked messages into memory, leading to OOM kills under load; set an explicit prefetch limit.
Source Context: Asynchronous background video processing queue worker.
Evidence: Worker processes consistently killed by OOM killer during traffic spikes due to loading thousands of messages simultaneously.