# Candidate: Skill Description Budget Truncation
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Long `SKILL.md` descriptions exceeding the 1,024-character discovery budget get truncated in startup prompts, hiding trailing trigger keywords and preventing auto-invocation; front-load primary trigger nouns and keep descriptions concise under 1,024 characters.
Source Context: Agent skill discovery and progressive disclosure
Evidence: Skill specifications cap `description` at 1,024 characters; keywords placed past the truncation boundary are omitted from the initial routing index.
