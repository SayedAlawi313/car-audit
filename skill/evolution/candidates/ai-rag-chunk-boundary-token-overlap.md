# Candidate: RAG Vector Chunk Boundary Token Splitting Loss
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Chunking documents for RAG vector embeddings using hard character limits without token-aware sliding window overlap cuts semantic sentences across boundaries. Implement token-based chunking with sliding window overlap.
Source Context: RAG document chunking and vector indexer pipeline
Evidence: Vector similarity search fails to retrieve multi-sentence facts when key entity names are split across chunk boundaries
