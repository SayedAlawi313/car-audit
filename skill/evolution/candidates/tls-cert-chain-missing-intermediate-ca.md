# Candidate: TLS Server Omitting Intermediate Certificate Chain Breaks Mobile/CLI Clients

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: Configuring a web server or load balancer with only the leaf certificate instead of the full certificate chain (`fullchain.pem`) passes desktop browser checks (which cache intermediates) but fails with `unable to verify the first certificate` in `curl`, Node.js, and mobile clients. Always serve the complete leaf-plus-intermediate chain.
Source Context: HTTPS reverse proxy or TLS termination configuration
Evidence: API clients and webhooks fail TLS handshakes even though desktop browsers show a valid padlock.
