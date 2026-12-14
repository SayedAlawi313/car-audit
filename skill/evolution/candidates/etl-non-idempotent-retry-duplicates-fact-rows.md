# Candidate: Non-Idempotent ETL Retry Duplicates Fact-Table Rows

Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Retrying a failed batch ETL load with `INSERT INTO` instead of `MERGE` / `UPSERT` or partition-replace (`DELETE` + `INSERT` in one transaction) duplicates rows from partially succeeded chunks. Make every ETL load idempotent by partition or primary key.
Source Context: Daily batch data-warehouse ingestion pipeline
Evidence: Retrying a timed-out warehouse load doubles revenue and event counts for the affected date partition.
