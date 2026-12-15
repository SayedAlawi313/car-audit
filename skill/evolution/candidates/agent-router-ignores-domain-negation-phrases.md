# Candidate: Keyword-Based Skill Router Triggered by Negated Terms

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Routing prompts using bag-of-words keyword matching without handling negation ("do not use Docker", "without Kubernetes") dispatches requests to the negated skill's playbook. Weight negated phrases negatively or use semantic intent classification.
Source Context: Natural-language skill router for developer assistant
Evidence: Prompts saying "deploy without Docker" still trigger the Docker containerization skill.
