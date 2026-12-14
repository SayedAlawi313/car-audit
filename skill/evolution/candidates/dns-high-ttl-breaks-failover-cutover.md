# Candidate: Keep DNS TTLs Low on Failover and Load-Balanced Records

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md

Rule: Set DNS TTLs to 30–60 seconds on active-failover, blue-green, or dynamically scaled endpoints rather than multi-hour defaults, because stale resolver caches keep routing traffic to dead or drained IPs long after DNS cutover.

Source Context: technology software infra-and-sre networking-dns-and-tls

Evidence: Observed in regional failover drills where 3600-second DNS TTLs delayed client traffic migration for nearly an hour after health checks flipped.
