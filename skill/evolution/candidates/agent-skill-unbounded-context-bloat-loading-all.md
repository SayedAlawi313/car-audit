# Candidate: Eagerly Loading All Skill Files Bloats System Prompt Context

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Injecting the full markdown body of dozens of skills into every conversation's system prompt wastes thousands of tokens and dilutes instruction adherence. Load only skill names and one-line descriptions at startup, and read `SKILL.md` on demand when routed.
Source Context: Agent harness managing a large skill catalog
Evidence: Eagerly loading 20+ full skills consumes >30k tokens before the user sends a single message.
