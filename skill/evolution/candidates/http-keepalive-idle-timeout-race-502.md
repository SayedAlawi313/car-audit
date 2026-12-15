# Candidate: HTTP Keep-Alive Timeout Race Causes 502 Bad Gateway
Target: playbooks/technology/software/backend/apis-and-contracts.md
Rule: Setting an application server's HTTP `keepAliveTimeout` shorter than the upstream load balancer's idle timeout causes the app to close sockets mid-reuse and trigger intermittent `502 Bad Gateway` errors; set server `keepAliveTimeout` slightly higher than the load balancer timeout.
Source Context: Node.js HTTP server behind reverse proxy
Evidence: Node.js defaults to 5s `keepAliveTimeout` while ALBs default to 60s, causing socket reset races.
