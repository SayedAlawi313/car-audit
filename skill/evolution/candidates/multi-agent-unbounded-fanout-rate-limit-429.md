# Candidate: Unbounded Parallel Subagent Fan-Out Triggers 429 Rate Limits

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Launching 20+ parallel subagents simultaneously against the same LLM API key saturates tokens-per-minute (TPM) quotas and causes cascading `429 Too Many Requests` failures. Bound parallel agent concurrency with a semaphore and exponential backoff.
Source Context: Multi-agent workflow fanning out over repository files
Evidence: Unbounded parallel fan-outs fail mid-batch on rate limits, leaving partial un-aggregated results.
