# Candidate: Immediate Exit on SIGTERM Drops In-Flight Requests
Target: playbooks/technology/software/backend/microservices-and-queues.md
Rule: Exiting immediately on `SIGTERM` drops active HTTP requests and leaves database transactions half-committed; stop accepting new connections, drain in-flight requests within a bounded timeout, and close pools cleanly.
Source Context: Containerized backend service lifecycle
Evidence: Orchestrators send `SIGTERM` before `SIGKILL`; ungraceful exits cause 502 errors during rolling deployments.
