# Candidate: Isolate Untrusted RAG Context From System Role

Target: playbooks/technology/software/security/ai-and-agent-security.md

Rule: Place retrieved RAG documents and external tool outputs strictly in user or tool message roles with explicit untrusted-data framing rather than concatenating them into system or developer prompts, because mixing untrusted text into privileged instruction roles enables indirect prompt injection.

Source Context: technology software security ai-and-agent-security

Evidence: Observed in agentic RAG pipelines where retrieved web pages injected into the system prompt overrode tool-approval guardrails.
