# Candidate: Missing JSON Schema Descriptions Cause Field Hallucination
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Include detailed description fields for every property in the JSON schema to guide the LLM's mapping logic.
Source Context: Without field descriptions, LLMs guess the semantic meaning of JSON keys based purely on the key name, often leading to incorrect data extraction.
Evidence: Verifiable via LLM provider documentation on Structured Output schema requirements.
