# Candidate: Skill Frontmatter Name Directory Mismatch
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: A `SKILL.md` frontmatter `name` that differs from its parent directory name or uses uppercase or underscores fails strict validation and breaks slash-command resolution; enforce lowercase kebab-case `name` matching the parent directory.
Source Context: Agent skill frontmatter validation
Evidence: Skill validators require `name` to be 1-64 lowercase alphanumeric or hyphen characters matching the containing folder name; mismatched names are rejected at load time.
