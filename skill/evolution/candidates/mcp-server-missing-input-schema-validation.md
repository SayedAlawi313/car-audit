# Candidate: MCP Tool Handler Trusts Model Arguments Without Runtime Validation

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Assuming an LLM always obeys JSON Schema `enum`, `minimum`, or `maxLength` constraints in MCP tool calls allows out-of-range or wrong-type arguments to crash backend handlers. Validate every MCP tool argument at runtime with Zod or Pydantic before execution.
Source Context: MCP server implementing parameterized tool handlers
Evidence: Models occasionally pass strings for integer fields or omit optional defaults, causing uncaught `TypeError` crashes.
