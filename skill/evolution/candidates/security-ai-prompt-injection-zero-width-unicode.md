# Candidate: AI Agent System Prompt Steganographic Exfiltration
Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Processing user inputs containing zero-width non-printable Unicode characters without input sanitization allows attackers to encode hidden prompt injection instructions. Strip non-printable Unicode control characters from agent inputs.
Source Context: Enterprise AI agent input sanitizer
Evidence: Hidden prompt injection payload executes undetected when zero-width space characters bypass string inspection filters
