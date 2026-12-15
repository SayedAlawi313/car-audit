# Candidate: RabbitMQ Consumer Unacknowledged Message Redelivery Storm
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Failing to acknowledge or reject poisoned queue messages within channel ack timeout triggers infinite consumer redelivery loops. Catch message processing exceptions and route dead-letter messages to DLQ.
Source Context: RabbitMQ message queue consumer worker
Evidence: Consumer queue CPU utilization reaches 100 percent due to continuous redelivery of malformed payload
