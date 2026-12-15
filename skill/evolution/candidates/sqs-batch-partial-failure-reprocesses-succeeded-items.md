# Candidate: Batch Queue Failure Reprocesses Succeeded Messages
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Throwing an error from a batch queue handler when only one message fails forces the broker to redeliver the entire batch, reprocessing already-succeeded items; return `batchItemFailures` with only the failed message IDs.
Source Context: Batch message queue consumer
Evidence: Failing a 10-message batch for 1 poison record causes 9 valid records to be executed twice.
