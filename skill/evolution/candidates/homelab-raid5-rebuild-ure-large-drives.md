# Candidate: RAID-5 Array Fails During Multi-Terabyte Rebuild on URE

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Building a homelab NAS with single-parity RAID-5 across large (8+ TB) drives risks an unrecoverable read error (URE) on a second disk during a multi-day rebuild, losing the entire pool. Use dual-parity RAID-Z2/RAID-6 for multi-terabyte arrays.
Source Context: Homelab NAS storage array provisioning
Evidence: A single drive failure triggers a 48-hour rebuild that aborts when a second drive hits one unreadable sector.
