# Candidate: Local HTTP/SSE MCP Server Without Origin Check Allows DNS Rebinding

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Binding an HTTP/SSE MCP server to `localhost` without validating the `Origin` header or requiring a bearer token allows malicious websites visited in the user's browser to invoke local MCP tools via DNS rebinding or cross-origin requests. Validate `Origin` and require per-session auth tokens.
Source Context: Localhost HTTP SSE MCP server
Evidence: A browser tab on an untrusted site sends `POST http://localhost:3000/messages` to trigger local tool execution.
