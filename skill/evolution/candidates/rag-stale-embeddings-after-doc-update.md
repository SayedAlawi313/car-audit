# Candidate: RAG Vector Index Serves Stale Chunks After Source Document Updates

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Appending updated document chunks to a vector store without deleting or tombstoning superseded `doc_id` embeddings causes RAG retrieval to surface outdated facts alongside new ones. Delete or upsert by stable `doc_id` and `chunk_index` on re-ingestion.
Source Context: Retrieval-augmented generation knowledge-base sync pipeline
Evidence: Updating a policy document leaves old policy chunks in the top-k results, causing contradictory LLM answers.
