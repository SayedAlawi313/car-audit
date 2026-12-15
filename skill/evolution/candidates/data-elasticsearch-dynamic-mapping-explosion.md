# Candidate: Elasticsearch Dynamic Mapping Field Limit Explosion
Target: playbooks/technology/software/data/caching-and-search.md
Rule: Ingesting unstructured JSON documents with arbitrary dynamic key names into Elasticsearch causes index mapping explosion. Disable dynamic mapping or set index.mapping.total_fields.limit bounds.
Source Context: Log aggregation and search indexer
Evidence: Elasticsearch cluster rejects document indexing requests when dynamic mapping field count exceeds 1000 fields
