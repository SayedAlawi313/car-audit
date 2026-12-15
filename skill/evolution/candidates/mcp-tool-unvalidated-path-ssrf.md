# Candidate: Validate MCP Tool Paths and URLs Against Allowlists

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md

Rule: Validate file paths and URLs passed to MCP tools against an explicit workspace allowlist or private-IP blocklist before execution, because LLM-generated arguments from untrusted context can trigger path traversal or SSRF against internal metadata endpoints.

Source Context: technology ai-and-prompts mcp-and-tool-use

Evidence: Observed in MCP tool implementations where unvalidated path or URL arguments from prompt-injected context allowed arbitrary file reads or internal metadata SSRF.
