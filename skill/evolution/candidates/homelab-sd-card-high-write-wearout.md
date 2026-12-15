# Candidate: Offload High-Write Workloads From Homelab SD Cards

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md

Rule: Move container databases, metrics stores, and verbose system logs off microSD cards onto SSD/NVMe storage or RAM-backed `tmpfs` (`log2ram`), because continuous random writes exhaust consumer flash cells and corrupt the root filesystem.

Source Context: technology hardware-and-robotics homelab-and-local-networking

Evidence: Observed in SBC homelab nodes running Home Assistant and Prometheus where unmitigated SQLite and WAL writes killed microSD cards within months.
