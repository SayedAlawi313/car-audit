# Candidate: AI Technical Spec Non-Deterministic State Handling Gap
Target: playbooks/technology/ai-and-prompts/prds-and-technical-specs.md
Rule: Authoring technical specs for LLM integrations without defining fallback behavior for API timeouts and content filter refusals leads to unhandled runtime errors. Specify concrete fallback states for all LLM failure modes.
Source Context: AI feature technical specification document
Evidence: Application crashes with unhandled HTTP 429 rate limit error when LLM API provider throttles production traffic
