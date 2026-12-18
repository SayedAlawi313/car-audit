# Candidate: Preserve Trace Context Across Message Queues

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Propagate trace or correlation context through message headers as well as downstream HTTP and RPC calls; otherwise a request trace ends at the asynchronous queue boundary.
Source Context: Order processing across services and a message broker
Evidence: Without the originating trace identifier on queued messages, logs from the consumer cannot be joined to the request that produced them.
