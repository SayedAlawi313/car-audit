# Candidate: Spark ETL Pipeline Data Skew Executor OOM Crash
Target: playbooks/technology/software/data/data-pipelines-and-etl.md
Rule: Performing DataFrame joins in Apache Spark on skewed partition keys causes single executor memory overflow. Salting skewed join keys with random integer prefixes balances partition data distribution.
Source Context: Big data ETL pipeline processor
Evidence: Spark job fails with FetchFailedException Out-Of-Memory when processing skewed customer ID join key
