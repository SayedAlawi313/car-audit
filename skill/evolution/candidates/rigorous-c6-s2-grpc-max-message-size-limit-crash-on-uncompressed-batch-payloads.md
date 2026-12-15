# Candidate: gRPC Max Message Size Limit Crash on Uncompressed Batch Payloads

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Exceeding default gRPC 4MB message limits (`MaxRecvMsgSize`) when transferring batch records terminates connections -> Configure explicit client/server message size options.
Source Context: gRPC microservice communication and payload limits audit
Evidence: RPC termination with `ResourceExhausted: gRPC message exceeds maximum size`.
