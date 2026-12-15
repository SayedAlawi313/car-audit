# Candidate: Row-by-Row INSERTs in ETL Pipeline Bottleneck Ingestion

Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Executing individual `INSERT` statements inside a loop for 100k+ ETL rows incurs per-row network round-trips and WAL fsync overhead, slowing loads by 50-100x. Use `COPY` or multi-row batched inserts inside a single transaction.
Source Context: Batch data ingestion worker loading records into PostgreSQL
Evidence: Switching from row-by-row inserts to `COPY` reduces a 20-minute ETL job to under 15 seconds.
