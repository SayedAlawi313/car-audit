# Candidate: Multi-Agent Missing Recursion Depth Cap
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Permitting worker agents to spawn nested subagents without a `max_depth` or `recursion_limit` budget causes exponential agent fan-out on ambiguous tasks; enforce a strict recursion depth cap and propagate remaining step budgets to children.
Source Context: Hierarchical subagent delegation
Evidence: Unbounded recursive delegation multiplies token and API spend exponentially when each worker decomposes an unclear subtask into further subagents.
