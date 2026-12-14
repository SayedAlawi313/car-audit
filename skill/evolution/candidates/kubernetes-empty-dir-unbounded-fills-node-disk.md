# Candidate: Kubernetes emptyDir Without sizeLimit Evicts Neighboring Pods

Target: playbooks/technology/software/infra-and-sre/containers-and-k8s.md
Rule: Mounting an `emptyDir` volume in Kubernetes without `sizeLimit` allows a single pod's temp files or logs to fill the node's ephemeral root filesystem, triggering `DiskPressure` evictions across all pods on that node. Set explicit `emptyDir.sizeLimit` and ephemeral-storage limits.
Source Context: Kubernetes workload writing temporary scratch files
Evidence: A runaway batch job writing to `/tmp` fills the node disk and evicts healthy co-located services.
