# Candidate: Queue Visibility Timeout Shorter Than Job Duration
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Setting a message queue visibility timeout shorter than worst-case job processing time causes duplicate concurrent executions before the first worker finishes; set visibility timeout above p99 processing duration or extend heartbeats mid-flight.
Source Context: Asynchronous background worker queue consumer
Evidence: Expired visibility windows re-deliver in-flight messages to a second worker, causing double-charging or race conditions.
