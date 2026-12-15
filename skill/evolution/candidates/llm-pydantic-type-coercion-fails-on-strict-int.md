# Candidate: Strict Type Validation Fails on LLM Float Coercion
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Use generous type hints in Pydantic models when accepting numerical IDs from LLMs to prevent coercion errors.
Source Context: LLMs sometimes output 1.0 instead of 1 for integer fields, causing strict schema validators to throw type errors.
Evidence: Verifiable via standard Pydantic strict mode validation documentation.
