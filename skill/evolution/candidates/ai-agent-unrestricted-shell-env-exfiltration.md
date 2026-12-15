# Candidate: Agent Shell Tool Inherits Host Secret Environment Variables

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Spawning agent-invoked shell or code-execution subprocesses with the parent process's full `env` exposes cloud API keys, database URLs, and tokens to prompt-injected commands. Pass a minimal allowlisted environment to agent sandboxes.
Source Context: AI coding or automation agent executing local shell commands
Evidence: A prompt-injected `env` or `printenv` command dumps host credentials when the child shell inherits `process.env`.
