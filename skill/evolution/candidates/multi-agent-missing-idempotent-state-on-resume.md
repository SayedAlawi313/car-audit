# Candidate: Non-Idempotent Multi-Agent Retries Duplicate External Side Effects

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Resuming or retrying a multi-agent workflow after a transient failure without checkpointing completed external tool calls (PRs, emails, DB writes) duplicates side effects. Persist step completion markers with idempotency keys before re-dispatching agents.
Source Context: Long-running multi-agent workflow with external side effects
Evidence: Retrying a failed orchestrator step opens duplicate GitHub PRs or sends duplicate notifications.
