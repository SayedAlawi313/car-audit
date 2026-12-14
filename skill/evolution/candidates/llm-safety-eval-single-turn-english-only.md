# Candidate: Test Safety Guardrails Against Multi-Turn and Multilingual Prompts

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md

Rule: Include multi-turn escalation sequences and non-English or low-resource language prompts in safety evaluation suites, because single-turn English-only benchmarks miss crescendo jailbreaks and cross-lingual guardrail bypasses.

Source Context: technology ai-and-prompts llm-evals-and-safety

Evidence: Observed in production guardrail audits where classifiers passed single-turn English tests but failed on multi-turn context buildup and translated prompts.
