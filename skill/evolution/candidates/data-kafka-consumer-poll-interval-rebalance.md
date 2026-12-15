# Candidate: Kafka Consumer Group Rebalance Throttling Delay
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Processing long-running batch iterations inside Kafka message listeners without calling poll continuously triggers consumer group rebalances. Tune max.poll.interval.ms or offload batch processing to async thread pools.
Source Context: Real-time event streaming pipeline
Evidence: Kafka broker marks consumer dead and triggers repeated partition rebalances when batch processing exceeds poll interval
