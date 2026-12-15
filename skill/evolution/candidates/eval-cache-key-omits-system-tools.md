# Candidate: Eval Cache Key Omits System Prompt or Tool Schema
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Eval runners that cache model responses solely by user prompt and model ID serve stale outputs after system prompt, temperature, or tool schema edits; include full system instructions and tool definitions in the cache key or pass `--no-cache` on release gates.
Source Context: Automated evaluation runner caching
Evidence: Cached eval runs report unchanged pass rates after modifying system guardrails or tool schemas when cache keys hash only user messages.
