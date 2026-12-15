# Candidate: MCP Stdio Server Stdout Logging Corrupts JSON-RPC
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Writing logs or debug output to `stdout` in a `stdio` MCP server corrupts the JSON-RPC message stream and disconnects the client; direct all server diagnostics and logs to `stderr`.
Source Context: Local Model Context Protocol server transport
Evidence: Any non-JSON-RPC line printed to `stdout` causes host JSON.parse failures on the transport frame.
