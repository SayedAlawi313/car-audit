# Candidate: Bound Retries After Gateway Timeouts

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Bound retries after 504 responses, use jittered backoff and a circuit breaker, and retry only idempotent or otherwise safe operations; unbounded retries can exhaust upstream connection pools during an outage.
Source Context: API gateway forwarding requests to a microservice
Evidence: Repeated retries during a downstream outage can consume upstream workers and connections faster than the failing service recovers.
