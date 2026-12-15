# Candidate: Structured Output Pydantic Optional Default Mismatch
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Defining Pydantic fields with `= None` defaults omits them from generated JSON Schema `required` arrays, failing strict-mode grammar compilers; keep all fields required with nullable types and normalize defaults in application code.
Source Context: Pydantic to JSON Schema export
Evidence: Pydantic `model_json_schema()` excludes fields with default values from `required`, which violates strict structured-output schema constraints.
