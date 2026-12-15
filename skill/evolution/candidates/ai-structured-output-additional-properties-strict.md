# Candidate: Structured Output Additional Properties Schema Leak
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Defining JSON schema for LLM structured output response format without additionalProperties false allows model to inject arbitrary unvalidated fields. Explicitly set additionalProperties false in root schema definitions.
Source Context: LLM structured output JSON schema validator
Evidence: Model generates unexpected extra object properties bypassing typed schema validation when additionalProperties is omitted
