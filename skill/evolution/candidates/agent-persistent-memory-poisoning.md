# Candidate: Guard Agent Persistent Memory Against Poisoning

Target: playbooks/technology/software/security/ai-and-agent-security.md

Rule: Validate, sanitize, and provenance-tag writes to an agent's persistent memory or long-term instruction store rather than trusting raw session summaries, because unverified memory writes allow a single prompt injection to persist across future sessions.

Source Context: technology software security ai-and-agent-security

Evidence: Observed in stateful assistant architectures where injected instructions in an external email were summarized into long-term memory and re-executed in later conversations.
