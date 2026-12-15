# Candidate: Avoid .local for Unicast Homelab DNS Zones

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md

Rule: Use a dedicated subdomain of a registered domain or `.home.arpa` (RFC 8375) for internal unicast DNS rather than `.local`, because `.local` is reserved for multicast DNS (RFC 6762) and causes resolution timeouts on macOS and Linux clients.

Source Context: technology hardware-and-robotics homelab-and-local-networking

Evidence: Observed in local network setups where Pi-hole or Unbound `.local` records failed unpredictably on Apple and systemd-resolved hosts.
