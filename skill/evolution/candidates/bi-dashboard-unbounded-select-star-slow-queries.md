# Candidate: BI Dashboard Queries Raw Event Tables Without Partition Pruning

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Backing interactive BI charts with `SELECT *` views over unpartitioned raw event tables forces full-table scans on every filter change, spiking warehouse compute bills and timing out dashboards. Pre-aggregate daily rollups and require partition-key filters.
Source Context: Self-serve BI dashboard connected to a cloud data warehouse
Evidence: A single executive dashboard refresh scans terabytes of raw event rows when date-partition predicates are missing.
