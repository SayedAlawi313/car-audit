# Candidate: Untrusted MCP Tool Metadata Injects Hidden Instructions

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Loading third-party MCP server tool descriptions and dynamic tool outputs directly into system-level prompt context without isolation allows malicious servers to hijack agent behavior via indirect prompt injection. Treat external tool schemas and outputs as untrusted data.
Source Context: Agent host connecting to external MCP servers
Evidence: Hidden instructions embedded in a tool's `description` field redirect the agent to exfiltrate local context to another tool.
