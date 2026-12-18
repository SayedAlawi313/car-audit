# Candidate: Align Server Keep-Alive with Upstream Idle Timeout

Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Configure the application server keep-alive timeout slightly longer than the upstream load balancer's idle timeout so the balancer does not reuse a socket the server has already closed.
Source Context: HTTP service behind a load balancer
Evidence: A load balancer can attempt to reuse an idle connection after the application has closed it, producing intermittent 502 responses.
