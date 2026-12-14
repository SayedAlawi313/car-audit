# Candidate: Unbounded Tool Execution Timeout Hangs Agent Orchestrator

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Invoking external MCP tools or shell commands without a hard per-call timeout allows a hung subprocess or stalled network socket to block the entire agent turn indefinitely. Enforce explicit per-tool timeouts and return structured timeout errors.
Source Context: Agentic tool-execution runtime
Evidence: A single hung `curl` or test watcher without a timeout stalls the orchestrator until the outer session expires.
