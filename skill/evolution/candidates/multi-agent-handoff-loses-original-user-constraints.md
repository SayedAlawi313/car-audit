# Candidate: Multi-Agent Handoff Drops Original User Constraints

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Delegating tasks to subagents with paraphrased summaries instead of forwarding exact user constraints (language, output format, forbidden actions) causes subagents to violate requirements the parent knew. Pass verbatim constraint blocks in every subagent brief.
Source Context: Coordinator agent delegating work to specialist subagents
Evidence: Subagents reply in English to Arabic requests or modify forbidden files when constraints are omitted from the handoff prompt.
