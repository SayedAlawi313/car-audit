# Candidate: Require Idempotency Keys for Multi-Agent Retries

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md

Rule: Attach a deterministic idempotency key to every side-effecting subagent action before retrying after a timeout or lost acknowledgment, because blind retries execute external mutations twice when the first worker actually succeeded.

Source Context: technology ai-and-prompts multi-agent-orchestration

Evidence: Observed in orchestrator timeout-retry flows where a worker completed its external API call just after the parent deadline, causing the retry worker to duplicate the mutation.
