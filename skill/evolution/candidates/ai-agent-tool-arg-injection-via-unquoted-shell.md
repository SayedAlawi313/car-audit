# Candidate: Agent Interpolating Tool Arguments Into Shell String Enables Injection

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Building a shell command string by interpolating LLM-generated arguments (`sh -c "grep ${query} ..."`) allows prompt-injected arguments to execute arbitrary shell commands. Pass arguments as an array (`execFile`) with `shell=False` and validate inputs.
Source Context: AI agent wrapping CLI utilities as tools
Evidence: A model-generated query containing `$(whoami)` executes when passed through `/bin/sh -c`.
