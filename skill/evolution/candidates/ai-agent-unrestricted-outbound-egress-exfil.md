# Candidate: Agent Sandbox With Unrestricted Outbound Internet Enables Data Exfiltration

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Running an AI coding or research agent in a container with unrestricted outbound `curl`/`fetch` access allows prompt-injected payloads to POST local workspace secrets to external attacker servers. Restrict sandbox egress to an explicit domain allowlist.
Source Context: Sandboxed AI agent executing code or network tools
Evidence: A prompt-injected snippet in a cloned repository exfiltrates `.env` files via an outbound HTTP POST.
