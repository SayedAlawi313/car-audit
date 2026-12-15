# Candidate: Eval Judge Continuous Scale Collapse
Target: playbooks/technology/ai-and-prompts/llm-evals-and-safety.md
Rule: Prompting an LLM-as-judge for a 1-100 continuous score causes narrow clustering around 80-90 and poor inter-rater agreement; use binary pass-fail assertions or anchored 1-3 rubrics with explicit criteria per level.
Source Context: Automated LLM-as-judge rubric design
Evidence: Continuous 1-100 judge scales exhibit low Cohen kappa against human labels compared to binary or anchored discrete rubrics.
