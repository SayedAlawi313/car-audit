# Candidate: RAG HNSW Filtered Search Low Recall
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Applying selective metadata filters during HNSW graph traversal can return fewer than `top_k` results or miss true nearest neighbors when filtered rows are sparse; enable iterative index scans or expand `ef_search` for filtered vector queries.
Source Context: Filtered vector database retrieval
Evidence: Selective pre-filters on HNSW indexes terminate early before finding `top_k` matching vectors unless iterative scan mode is enabled.
