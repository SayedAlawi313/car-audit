# Candidate: Static Host IP Assigned Inside Active DHCP Pool Causes Collisions

Target: skill/playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Configuring a static IP on a NAS or homelab server inside the router's active DHCP lease range causes intermittent IP conflicts when the router leases that same address to a new client. Reserve static IPs outside the DHCP pool or use DHCP static reservations.
Source Context: Local homelab or office LAN IP addressing
Evidence: Random packet drops and SSH disconnects occur whenever a phone or laptop joins the network and receives the server's IP.
