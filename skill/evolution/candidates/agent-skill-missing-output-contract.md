# Candidate: Agent Skill Without Output Contract Causes Orchestrator Parsing Failure

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Writing a delegated skill or subagent prompt without specifying its exact return format and completion criteria produces verbose prose that breaks downstream orchestrator parsing. Define an explicit output contract and termination condition in every skill.
Source Context: Modular agent skill and subagent definition
Evidence: Orchestrators fail to extract structured status or file lists when subagents return free-form summaries.
