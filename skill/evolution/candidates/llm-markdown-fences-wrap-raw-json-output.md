# Candidate: LLM Wraps Raw JSON in Markdown Fences
Target: playbooks/technology/ai-and-prompts/structured-outputs-and-guardrails.md
Rule: Strip markdown fences from the LLM response before parsing it as JSON.
Source Context: Even when instructed to output raw JSON, many models reflexively wrap the payload in markdown code blocks.
Evidence: Verifiable via Anthropic Claude prompt engineering best practices for avoiding JSON parse errors.
