# Candidate: LLM Tool Calls Fail When Relying on Prompt-Only JSON Schema

Target: playbooks/technology/ai-and-prompts/mcp-and-tool-use.md
Rule: Asking an LLM in prose to return valid JSON without enabling constrained decoding (`response_format` / strict tool schemas) and validating with a runtime parser causes markdown-fence wrapping and missing required fields. Enforce strict schema mode and validate outputs before execution.
Source Context: Agentic tool-calling pipeline parsing structured model outputs
Evidence: Unconstrained JSON prompts intermittently emit trailing commas or prose preambles that crash `JSON.parse()`.
