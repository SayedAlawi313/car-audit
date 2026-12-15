# Candidate: Kafka Consumer Group Rebalance Storm During Partition Redistribution

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Short session timeouts combined with heavy consumer processing halt cause continuous consumer group rebalances and message processing stalls -> Tune `session.timeout.ms` and `max.poll.interval.ms`.
Source Context: Apache Kafka event streaming infrastructure audit
Evidence: Consumer group stuck in perpetual rebalance loop during peak ingestion traffic.
