# Candidate: Structured Output Unhandled Refusal Field
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: When a model refuses a request under `strict: true` structured outputs, providers return `refusal` with `content: null`, causing unconditional `JSON.parse(content)` calls to crash; check `message.refusal` before parsing `message.content`.
Source Context: Structured output response parsing
Evidence: Safety refusals in structured-output mode populate `message.refusal` and leave `message.content` null, throwing a syntax or type error in naive parsers.
