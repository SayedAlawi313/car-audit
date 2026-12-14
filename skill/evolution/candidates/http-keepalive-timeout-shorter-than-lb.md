# Candidate: App Server Keep-Alive Timeout Shorter Than Load Balancer Causes 502s

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Configuring an application server's HTTP `keepAliveTimeout` shorter than the upstream load balancer's idle timeout causes race conditions where the LB sends a request on a closing socket, returning `502 Bad Gateway`. Set the app server's `keepAliveTimeout` slightly higher than the LB timeout.
Source Context: Node.js or Go HTTP service behind an AWS ALB or Nginx proxy
Evidence: Intermittent `502` responses occur under low-to-moderate traffic when the app closes idle keep-alive connections before the load balancer does.
