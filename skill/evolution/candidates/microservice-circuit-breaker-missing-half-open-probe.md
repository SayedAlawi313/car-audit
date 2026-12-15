# Candidate: Circuit Breaker Without Half-Open Recovery Probe
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Tripping a circuit breaker permanently without a half-open probe window leaves healthy recovered dependencies unreachable until manual restart; transition from open to half-open after a cooldown and close on consecutive successes.
Source Context: Resilient downstream HTTP client
Evidence: Without a half-open state, transient upstream outages become permanent self-inflicted downtime.
