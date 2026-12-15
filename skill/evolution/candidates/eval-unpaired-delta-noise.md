# Candidate: Eval Unpaired Aggregate Delta Noise
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Comparing prompt variants by raw aggregate pass-rate differences without paired significance testing mistakes random variance for improvement when variants fail on different subsets; run McNemar or paired bootstrap tests on identical case IDs.
Source Context: Evaluation comparison and release gating
Evidence: Two prompt variants with a 2-point aggregate difference frequently show non-significant p-values under paired testing when case-level flips offset each other.
