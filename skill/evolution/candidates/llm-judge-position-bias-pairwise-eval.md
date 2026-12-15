# Candidate: LLM-as-a-Judge Pairwise Evals Suffer From Position Bias

Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Running pairwise LLM-as-a-judge evaluations with Candidate A always first biases scores toward the first or second slot. Randomize A/B presentation order across pairs and swap-test each pair to average out position bias.
Source Context: Automated LLM-as-a-judge evaluation pipeline
Evidence: Swapping identical candidate order flips win-rates by 10-15% when position bias is uncorrected.
