# Candidate: Infinite DNS Caching Routes Traffic to Stale Cloud IPs

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Long-lived runtimes with infinite DNS caching (`networkaddress.cache.ttl=-1`) continue sending requests to terminated load-balancer or pod IPs after blue-green swaps or failovers. Configure a bounded DNS TTL (30-60s) and refresh pooled connections.
Source Context: Long-running backend service calling cloud endpoints via DNS
Evidence: After a managed database or ALB IP rotation, processes with unbounded DNS cache fail with connection timeouts until restarted.
