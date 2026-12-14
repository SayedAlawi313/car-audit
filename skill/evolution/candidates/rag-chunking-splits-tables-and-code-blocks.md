# Candidate: Fixed-Token RAG Chunking Splits Tables and Code Blocks Mid-Syntax

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Splitting markdown or technical documents at fixed 512-token boundaries slices tables, JSON schemas, and code blocks in half, destroying semantic retrieval accuracy. Use structure-aware chunking that respects headings, code fences, and table boundaries.
Source Context: Technical documentation RAG ingestion pipeline
Evidence: Queries about API parameters retrieve orphaned table rows without column headers when fixed-size chunking is used.
