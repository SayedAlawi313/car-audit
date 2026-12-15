# Candidate: Skill Router Overrides Explicit User Slash-Command Selection

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Running semantic skill routing even when the user explicitly invoked a `/skill-name` slash command can divert the request to a different playbook. Bypass semantic routing whenever an explicit skill invocation is present.
Source Context: Agent skill router handling both natural language and slash commands
Evidence: Explicit `/skill-name` requests get misrouted to a higher-scoring keyword match in an unrelated domain.
