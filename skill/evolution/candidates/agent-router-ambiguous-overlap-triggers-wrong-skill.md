# Candidate: Overlapping Skill Trigger Keywords Route Prompts to Wrong Agent

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Defining multiple agent skills with generic overlapping trigger phrases ("analyze code", "debug") causes the router to dispatch requests to the wrong skill. Give each skill mutually exclusive trigger conditions and negative examples ("Don't use for...").
Source Context: Multi-skill agent router configuration
Evidence: Adding a new skill with broad keywords degrades routing recall@5 on existing skills.
