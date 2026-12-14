# Candidate: Breaking Parquet Column Type Changes Crash Downstream Readers

Target: playbooks/technology/data-and-science/analytics-and-bi-dashboards.md
Rule: Changing an existing Parquet/Iceberg column type (e.g., `INT32` to `INT64` or `STRING`) or renaming columns in place breaks older BI and Spark readers with schema-mismatch errors. Add new nullable columns instead and deprecate old ones over a migration window.
Source Context: Data lake Parquet table schema evolution
Evidence: Downstream BI queries fail with `Parquet decoding error: incompatible schema` after in-place column type changes.
