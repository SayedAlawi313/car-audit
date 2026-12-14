# Candidate: Agentic Tool-Retry Loop Burns Token Budget Without Step Cap

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Allowing an autonomous agent to retry failing tool calls indefinitely without a per-task step cap or circuit breaker burns massive token budgets on deterministic errors (e.g., 403 or invalid schema). Enforce `max_steps` and abort after consecutive identical tool errors.
Source Context: Multi-step autonomous agent orchestration loop
Evidence: A deterministic tool permission error triggers 50+ identical retries until the context window or billing quota is exhausted.
