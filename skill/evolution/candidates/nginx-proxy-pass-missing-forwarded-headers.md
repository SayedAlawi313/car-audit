# Candidate: Reverse Proxy Omitting X-Forwarded-Proto and Host Headers

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Terminating TLS at Nginx or a load balancer without forwarding `Host`, `X-Forwarded-For`, and `X-Forwarded-Proto` causes upstream apps to see HTTP instead of HTTPS and generate broken redirect URLs. Set those headers explicitly in `proxy_set_header`.
Source Context: TLS-terminating reverse proxy forwarding traffic to an application server
Evidence: Upstream OAuth callbacks and absolute redirects emit `http://` or internal hostnames when `X-Forwarded-Proto` and `Host` are missing.
