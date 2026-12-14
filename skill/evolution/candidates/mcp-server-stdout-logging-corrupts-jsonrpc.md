# Candidate: Stdio MCP Server Writing Debug Logs to stdout Corrupts JSON-RPC

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Printing `console.log()` or `print()` debug statements to `stdout` inside a `stdio`-transport MCP server corrupts the newline-delimited JSON-RPC stream and crashes the client connection. Route all server diagnostics strictly to `stderr`.
Source Context: Local stdio MCP server implementation
Evidence: MCP host fails with `JSON parse error` on startup when third-party libraries log banners to `stdout`.
