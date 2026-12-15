# Candidate: AWS S3 Eventual Consistency Race Condition on Immediate Read-After-Write

Target: playbooks/technology/software/infra-and-sre/cloud-and-infrastructure.md
Rule: Assuming immediate global consistency for S3 metadata updates after PUT requests leads to `NoSuchKey` errors in rapid workflows -> Design idempotent fallback handlers for object retrieval.
Source Context: AWS cloud storage integration and consistency audit
Evidence: Intermittent file download failures immediately following upload completion.
