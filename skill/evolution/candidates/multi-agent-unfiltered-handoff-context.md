# Candidate: Multi-Agent Unfiltered Handoff Context
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Passing either only the final message or the entire raw transcript during an agent handoff drops upstream constraints or floods the target agent with irrelevant tool noise; apply an input filter that forwards structured goal, constraints, and artifact paths.
Source Context: Agent-to-agent handoff protocols
Evidence: Unfiltered handoffs degrade downstream tool accuracy while single-message handoffs lose earlier user constraints established in prior turns.
