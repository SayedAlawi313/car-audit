# Candidate: Stage ETL Outputs and Swap Atomically on Completion

Target: playbooks/technology/software/data/data-pipelines-and-etl.md

Rule: Write batch ETL outputs to a temporary staging prefix or table and promote via an atomic rename or partition swap only after validation passes, because writing directly to live partitions exposes downstream consumers to partial or corrupt data on mid-job failure.

Source Context: technology software data data-pipelines-and-etl

Evidence: Observed in data-lake pipelines where a failed Spark job left half-written Parquet files in the production date partition.
