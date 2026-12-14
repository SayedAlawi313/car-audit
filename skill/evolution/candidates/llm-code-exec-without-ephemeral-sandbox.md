# Candidate: Isolate LLM-Generated Code Execution in Ephemeral Sandboxes

Target: playbooks/technology/software/security/ai-and-agent-security.md

Rule: Execute LLM-generated code, shell commands, or dynamic queries inside an ephemeral, network-restricted sandbox with least-privilege credentials rather than the host application process, because prompt injection or model hallucinations can otherwise read host secrets or mutate production state.

Source Context: technology software security ai-and-agent-security

Evidence: Observed in code-interpreter integrations where running generated scripts directly in the API worker process exposed environment variables and local files.
