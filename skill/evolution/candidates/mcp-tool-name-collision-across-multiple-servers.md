# Candidate: Unnamespaced MCP Tool Names Collide Across Multiple Servers

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Registering tools with generic names (`search`, `query`, `read_file`) from multiple connected MCP servers without server-prefix namespacing causes silent tool shadowing or wrong-server execution. Namespace tools by `<server_id>__<tool_name>`.
Source Context: Agent host connected to multiple MCP servers simultaneously
Evidence: Connecting a second MCP server that also exports `search` silently overrides the first server's tool.
