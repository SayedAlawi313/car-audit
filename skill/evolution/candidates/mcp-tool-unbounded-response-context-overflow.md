# Candidate: Bound and Paginate MCP Tool Responses

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md

Rule: Enforce hard byte or line limits with cursor pagination on MCP tool outputs before returning them to the model, because unbounded raw payloads overflow the context window and silently evict system instructions or prior constraints.

Source Context: technology ai-and-prompts mcp-and-tool-use

Evidence: Observed in MCP file-search and log-reader tools that returned megabyte-scale responses, causing context truncation and instruction forgetting.
