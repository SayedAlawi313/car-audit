# Candidate: MCP Tool Call Request ID Collision
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Generating non-unique string or integer tool call IDs across concurrent MCP JSON-RPC requests causes tool response routing collisions. Use UUIDs or monotonically increasing atomic counters for jsonrpc request IDs.
Source Context: Model Context Protocol agent tool dispatcher
Evidence: Agent receives tool execution response for wrong tool call when concurrent requests reuse static integer request IDs
