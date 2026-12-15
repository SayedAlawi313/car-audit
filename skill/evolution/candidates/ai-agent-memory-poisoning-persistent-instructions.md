# Candidate: Persistent Agent Memory Poisoning Persists Across Sessions

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Writing unverified external content or user-submitted summaries into an agent's long-term persistent memory store allows indirect prompt injections to survive across future sessions. Sanitize, provenance-tag, and gate memory writes on trusted sources.
Source Context: AI assistant with cross-session long-term memory
Evidence: A poisoned instruction saved to user memory during one session continues hijacking tool calls in later unrelated sessions.
