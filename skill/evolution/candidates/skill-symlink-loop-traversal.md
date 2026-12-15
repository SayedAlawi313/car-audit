# Candidate: Skill Symlink Loop Traversal
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Recursive skill loaders that follow symlinks or descend into `references/` and `scripts/` can hit infinite directory loops or register vendored `SKILL.md` files as top-level skills; scan only direct skill roots without following cyclic symlinks.
Source Context: Agent skill directory scanning
Evidence: Standard skill layouts place `SKILL.md` at the skill root with optional `scripts/` and `references/` subdirectories; unbounded recursive traversal indexes nested templates as active skills.
