# Candidate: Circuit Breakers Need a Half-Open Recovery Probe

Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: After a cooldown, transition an open circuit breaker to half-open and allow bounded probes; close it only after successful probes so a recovered dependency can become reachable without an operator restart.
Source Context: Service-to-service dependency circuit breaker
Evidence: A breaker that never probes after opening leaves a recovered dependency unavailable until manual intervention.
