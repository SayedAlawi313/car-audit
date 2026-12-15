# Candidate: MCP Server Returning Unpaginated List Results Truncates Catalog

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Implementing `tools/list` or `resources/list` in an MCP server without `nextCursor` pagination when exposing hundreds of items causes clients to hit payload limits or miss entries. Support cursor-based pagination on all list endpoints.
Source Context: Enterprise MCP server exposing large resource catalogs
Evidence: Clients only see the first page of resources when the server omits `nextCursor` support.
