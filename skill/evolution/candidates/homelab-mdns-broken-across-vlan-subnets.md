# Candidate: mDNS Device Discovery Fails Across Segmented Homelab VLANs

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Isolating IoT devices on a separate VLAN from phones or Home Assistant without an mDNS reflector (`avahi-daemon` or router mDNS repeater) blocks `.local` multicast discovery (`224.0.0.251`). Enable an mDNS reflector across the target VLAN interfaces.
Source Context: Segmented homelab network with IoT and client VLANs
Evidence: Smart-home controllers cannot discover Matter, AirPlay, or Chromecast devices on the IoT subnet.
