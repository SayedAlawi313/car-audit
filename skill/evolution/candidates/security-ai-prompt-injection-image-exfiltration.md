# Candidate: AI Agent Indirect Prompt Injection Image Exfiltration
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Allowing AI agents to render unauthenticated Markdown image tags from external untrusted content enables data exfiltration via URL query parameters. Sanitize rendered Markdown and strip external image URLs in agent responses.
Source Context: Autonomous AI agent chat interface
Evidence: Agent renders Markdown image tag appending sensitive context to external URL query string upon processing untrusted document
