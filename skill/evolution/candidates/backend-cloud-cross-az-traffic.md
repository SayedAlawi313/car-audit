# Candidate: Cross-AZ Data Transfer
Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md
Rule: Optimize service discovery and load balancing to prefer routing internal microservice traffic within the same Availability Zone.
Source Context: Kubernetes service mesh
Evidence: The company paid massive inter-AZ data transfer fees because web pods in AZ-A randomly fetched data from cache pods in AZ-B.
