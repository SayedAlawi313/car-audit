# Candidate: Agent Router Without Confidence Threshold Dispatches Wrong Skill

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Always picking the top-1 scoring skill in an agent router without a minimum confidence threshold forces unrelated queries into a mismatched playbook. Set a fallback threshold and route low-confidence queries to a general first-principles handler.
Source Context: Automated skill-routing classifier
Evidence: Out-of-domain queries receive low-similarity matches that inject irrelevant instructions into the model context.
