# Candidate: Unbounded MCP Tool Output Floods Model Context Window

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Returning entire log files, database dumps, or multi-megabyte JSON arrays from an MCP tool call overflows the model's context window and degrades reasoning. Paginate or truncate tool outputs with explicit byte/line caps and return a continuation cursor.
Source Context: MCP server exposing search, log, or database query tools
Evidence: A single unpaginated `read_logs` tool call consumes 80k+ tokens and pushes earlier instructions out of context.
