# Candidate: Orphaned EBS Volume Accumulation
Target: playbooks/technology/software/cloud-iac-and-finops.md
Rule: Terminating compute instances without explicitly flagging their attached secondary storage volumes for deletion leaves them accumulating silent monthly storage charges indefinitely. Fix: Set DeleteOnTermination=true for attached block storage volumes in the IaC template or implement a scheduled lambda to reap unattached volumes.
Source Context: running CI/CD pipelines that dynamically spin up and destroy testing environments.
Evidence: The FinOps audit reveals 2,000 unattached 100GB EBS volumes costing the company thousands of dollars per month for deleted environments.
