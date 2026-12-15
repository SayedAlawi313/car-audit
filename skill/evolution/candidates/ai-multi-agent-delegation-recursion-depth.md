# Candidate: Multi-Agent Delegation Circular Loop Deadlock
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Allowing agents to delegate subtasks to sibling agents without recursion depth tracking creates infinite handoff loops. Enforce a maximum delegation depth counter and pass lineage metadata in agent call context.
Source Context: Autonomous multi-agent supervisor orchestrator
Evidence: Agent delegation chain loops endlessly between research and summarizer agents exhausting context tokens and API quotas
