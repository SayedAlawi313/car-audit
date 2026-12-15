# Candidate: LLM Eval Dataset Contamination Test Set Leakage
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Including evaluation test benchmark prompts in model fine-tuning dataset causes artificial high eval accuracy scores. Hash and filter eval dataset prompts against training corpora before model evaluation.
Source Context: LLM automated evaluation and benchmarking framework
Evidence: Benchmark evaluation score drops by 35 percent when tested on newly generated synthetic prompts absent from training data
