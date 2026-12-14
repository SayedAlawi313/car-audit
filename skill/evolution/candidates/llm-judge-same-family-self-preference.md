# Candidate: Avoid Same-Model-Family LLM-as-a-Judge Bias

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md

Rule: Use a distinct model family or deterministic rubric checks rather than the generator model itself as the LLM judge, because same-family judges exhibit self-preference bias and assign inflated scores to their own stylistic or factual errors.

Source Context: technology ai-and-prompts llm-evals-and-safety

Evidence: Observed in automated evaluation suites where using the same model family for both generation and judging masked systematic hallucinations and inflated pass rates.
