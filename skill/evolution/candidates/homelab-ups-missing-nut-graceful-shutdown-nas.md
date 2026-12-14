# Candidate: Homelab NAS Without UPS Shutdown Hook Suffers Filesystem Corruption

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Connecting a NAS or hypervisor to a UPS battery without configuring USB/SNMP shutdown signaling (such as NUT) merely delays the hard power-off by 15 minutes. Configure automated graceful shutdown when battery drops below 20% or 5 minutes remaining.
Source Context: Homelab server and storage array on UPS backup
Evidence: Prolonged power outages drain the UPS completely and cut power mid-write, risking ZFS/RAID array corruption.
