# Candidate: Silent Context Truncation Drops System Instructions or Key Facts

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Passing prompts that exceed a model's context window or relying on silent middle-truncation drops critical system guardrails or retrieved evidence without raising an error. Count tokens before dispatch and fail fast or summarize explicitly.
Source Context: Long-document RAG or multi-turn agentic chat service
Evidence: Long user transcripts push retrieved context past the token limit, causing hallucinated answers or bypassed system rules.
