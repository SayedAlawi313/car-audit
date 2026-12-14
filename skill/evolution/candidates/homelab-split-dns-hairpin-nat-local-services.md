# Candidate: Homelab Public Domain Fails on LAN Without Split-Horizon DNS

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Accessing self-hosted services via their public domain (`nas.example.com`) from inside the LAN fails or routes slowly through the WAN interface when the router lacks hairpin NAT. Configure split-horizon DNS locally to resolve internal services directly to their LAN IPs.
Source Context: Self-hosted homelab reverse proxy and local DNS server
Evidence: Laptops work on cellular data but fail to reach local services when connected to home Wi-Fi.
