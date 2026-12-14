# Candidate: Embedding Model Version Drift Breaks Vector Similarity Search

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Upgrading the query embedding model (or changing its dimension/normalization) without re-indexing existing document vectors in the vector store produces meaningless cosine-similarity scores. Version-tag every vector collection by `(model_id, dimensions)` and re-index on model changes.
Source Context: RAG retrieval pipeline upgrading embedding models
Evidence: Retrieval recall collapses silently after an embedding model upgrade because old and new vectors live in incompatible spaces.
