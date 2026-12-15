# Candidate: System Prompt Dynamic Prefix Breaks Caching
Target: playbooks/technology/ai-and-prompts/system-prompts-and-personas.md
Rule: Embedding per-request timestamps, user IDs, or session counters at the top of a system prompt invalidates prefix-based prompt caching on every request; keep the system prompt prefix strictly static and append dynamic context at the end or in user messages.
Source Context: Production system prompt caching
Evidence: Prefix-based prompt caches require byte-identical leading tokens; a single changing timestamp at line 1 forces a full cache miss on every turn.
