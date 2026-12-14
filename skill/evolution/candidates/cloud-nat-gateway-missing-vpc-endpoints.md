# Candidate: Route Object-Store Traffic Through VPC Gateway Endpoints

Target: playbooks/technology/software/infra-and-sre/cloud-iac-and-finops.md

Rule: Provision free VPC Gateway Endpoints for S3 and DynamoDB in private subnets rather than routing storage traffic through NAT Gateways, because NAT data-processing charges multiply rapidly on ETL and container-image pulls.

Source Context: technology software infra-and-sre cloud-iac-and-finops

Evidence: Observed in AWS FinOps audits where missing S3 Gateway Endpoints caused thousands of dollars per month in avoidable NAT Gateway data-processing fees.
