# Candidate: Unbounded ZFS ARC Cache OOMKills Co-Located Homelab VMs

Target: playbooks/technology/hardware-and-robotics/homelab-and-local-networking.md
Rule: Running ZFS on a Proxmox or Linux hypervisor with default `zfs_arc_max` (50% of host RAM) alongside memory-hungry VMs causes sudden host OOMKills under heavy disk reads. Cap `zfs_arc_max` explicitly in `/etc/modprobe.d/zfs.conf`.
Source Context: Homelab hypervisor hosting both ZFS storage and VMs
Evidence: Large backup reads expand ZFS ARC until the Linux OOM killer terminates running virtual machines.
