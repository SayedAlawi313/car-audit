# Candidate: Native VLAN Mismatch Across Switch Trunks Leaks Traffic

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Configuring different native (untagged) VLAN IDs on opposite ends of an 802.1Q trunk link between managed switches silently bridges two separate VLANs together, breaking isolation and causing spanning-tree errors. Explicitly match native VLANs or tag all traffic on trunks.
Source Context: Managed homelab switch trunking multiple VLANs
Evidence: Devices on VLAN 10 suddenly receive DHCP leases from VLAN 20 across a mismatched trunk port.
