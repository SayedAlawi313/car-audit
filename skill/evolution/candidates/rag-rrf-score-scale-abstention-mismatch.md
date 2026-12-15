# Candidate: RAG RRF Score Scale Abstention Mismatch
Target: playbooks/technology/ai-and-prompts/rag-and-context-engineering.md
Rule: Applying a cosine-similarity abstention threshold to hybrid search results after Reciprocal Rank Fusion (`1 / (k + rank)`) falsely triggers abstention on every query because RRF scores peak near 0.033; threshold on raw reranker logits or calibrate a separate RRF cutoff.
Source Context: Hybrid dense-lexical retrieval fusion
Evidence: With standard RRF constant `k=60`, rank-1 in both legs yields `2 / 61` (~0.0328), which always falls below a 0.25 cosine threshold.
