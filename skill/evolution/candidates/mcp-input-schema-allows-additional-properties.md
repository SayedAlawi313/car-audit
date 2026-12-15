# Candidate: MCP Input Schema Allows Additional Properties
Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Omitting `additionalProperties: false` on MCP tool `inputSchema` objects lets models pass misspelled or hallucinated optional keys that handlers silently ignore; set `additionalProperties: false` to reject unknown parameters at schema validation.
Source Context: MCP tool JSON Schema definition
Evidence: Without `additionalProperties: false`, JSON Schema validators accept unrecognized argument keys, masking parameter name typos during tool invocation.
