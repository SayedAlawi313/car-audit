# Candidate: DNS Negative Caching (NXDOMAIN) Delays Newly Provisioned Services

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Querying a newly provisioned subdomain before DNS propagation completes caches an `NXDOMAIN` negative response in recursive resolvers for the SOA `MINIMUM` TTL (often 1-24 hours). Avoid pre-provisioning health checks against uncreated DNS records and keep SOA negative TTLs low (60-300s).
Source Context: Automated service provisioning and DNS cutover
Evidence: Health-check probes fired before Route53/Cloudflare record creation lock resolvers into `NXDOMAIN` for hours.
