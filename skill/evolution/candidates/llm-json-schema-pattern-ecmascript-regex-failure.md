# Candidate: LLM JSON Schema Pattern RegEx ECMAScript Incompatibility

Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When passing regex patterns in LLM structured output JSON schemas, non-ECMAScript regex syntax triggers silent engine schema compilation failure or fallback; validate all JSON schema pattern strings against standard ECMAScript regex syntax.
Source Context: LLM structured output schema validator for data extraction
Evidence: Schema compilation failed when prompt schema included lookbehinds in property format constraint.
