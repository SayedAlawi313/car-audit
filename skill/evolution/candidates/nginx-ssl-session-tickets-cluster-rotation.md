# Candidate: Nginx SSL Session Tickets Not Rotated Across Cluster

Target: playbooks/technology/software/infra-and-sre/networking-dns-and-tls.md
Rule: In multi-node Nginx clusters, static `ssl_session_ticket_key` configuration without synchronous rotation causes TLS connection failures on resumed sessions.
Source Context: Reverse proxy cluster configuration for terminating high-volume TLS connections.
Evidence: Observed intermittent TLS handshake failures during rolling restarts when clients resumed sessions on a different node.