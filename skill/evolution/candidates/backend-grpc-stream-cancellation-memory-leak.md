# Candidate: gRPC Streaming Response Connection Cancellation Leak
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Omitting Context cancellation listeners on gRPC server streaming handlers causes worker threads to continue pushing messages to closed transport streams. Monitor Context.isCancelled on server stream iterations.
Source Context: High-throughput gRPC microservice streaming gateway
Evidence: Server memory usage grows monotonically when streaming clients disconnect without sending close frame
