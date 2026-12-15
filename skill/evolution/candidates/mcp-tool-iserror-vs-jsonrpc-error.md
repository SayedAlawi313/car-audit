# Candidate: MCP Tool Execution Error Returned as JSON-RPC Protocol Error
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning a JSON-RPC protocol error for a tool execution failure instead of a tool result with `isError: true` prevents the model from seeing actionable recovery text and can reset the client session; return `isError: true` with descriptive `content` for domain errors.
Source Context: MCP server tool error handling
Evidence: MCP specification distinguishes protocol-level JSON-RPC errors from tool execution errors (`isError: true`) so models can inspect failures and self-correct.
