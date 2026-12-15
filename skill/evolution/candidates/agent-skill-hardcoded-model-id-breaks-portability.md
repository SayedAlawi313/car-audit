# Candidate: Hardcoding Provider Model IDs Inside Skills Breaks Portability

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Hardcoding a specific vendor model snapshot string inside a reusable `SKILL.md` or subagent definition causes failures when the skill runs on another provider or after model deprecation. Inherit the parent session's model by default or use abstract tier aliases.
Source Context: Cross-environment agent skill definition
Evidence: Skills pinned to deprecated dated model IDs fail with `model_not_found` across workspaces.
