# Candidate: Public Benchmark Eval Set Contaminated by Model Pretraining

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Evaluating model upgrades solely on public benchmark datasets that were likely memorized during pretraining overstates real-world capability. Maintain a private, versioned holdout eval set derived from real production tasks.
Source Context: Model selection and prompt evaluation benchmark suite
Evidence: Newer models score 95% on public benchmarks while failing on slightly rephrased internal tasks.
