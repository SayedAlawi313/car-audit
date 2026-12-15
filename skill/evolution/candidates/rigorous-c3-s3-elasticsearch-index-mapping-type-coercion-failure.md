# Candidate: Elasticsearch Index Mapping Type Coercion Failure

Target: playbooks/technology/software/backend/data-and-science.md
Rule: Indexing mixed data types (string vs integer) into unconstrained Elasticsearch fields triggers dynamic mapping conflicts -> Explicitly define field mappings in index templates.
Source Context: Elasticsearch search indexing and data pipeline audit
Evidence: Document ingestion failure with `mapper_parsing_exception` errors.
