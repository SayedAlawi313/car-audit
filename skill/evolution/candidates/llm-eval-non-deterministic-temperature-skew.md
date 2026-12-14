# Candidate: LLM Eval Suite Run With Non-Zero Temperature Masks Regressions

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running automated LLM regression evals with `temperature > 0` introduces stochastic pass/fail noise that hides real prompt regressions in CI. Pin `temperature=0` (or `seed` where supported) and run multi-trial pass@k for stochastic tasks.
Source Context: CI evaluation harness for prompt and model upgrades
Evidence: Identical prompt commits flip between passing and failing across consecutive CI runs when temperature is left at `0.7`.
