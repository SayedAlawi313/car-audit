# Candidate: JSON Schema additionalProperties Ignored in Strict Mode
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Explicitly set "additionalProperties": false in JSON Schema to prevent the LLM from hallucinating extra fields in structured outputs.
Source Context: OpenAI API Strict Structured Outputs specification explicitly requires this for guaranteed adherence.
Evidence: Verifiable via standard JSON Schema documentation and OpenAI specification requiring additionalProperties=false.
