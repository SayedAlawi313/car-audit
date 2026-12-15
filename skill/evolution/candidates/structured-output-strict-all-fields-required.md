# Candidate: Structured Output Strict Mode Requires All Fields in Required
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: In provider `strict: true` structured output mode, omitting any `properties` key from the `required` array causes HTTP 400 schema rejection; list every property in `required` and model optionality via nullable union types.
Source Context: Constrained JSON Schema generation
Evidence: Strict grammar compilers require `required` to contain all keys in `properties` and reject schemas with optional unrequired keys at request time.
