# Candidate: Agent Auto-Approves Destructive Commands Without Human Confirmation

Target: playbooks/technology/software/security/ai-and-agent-security.md
Rule: Running an autonomous agent with `--yolo` or blanket auto-approval over database drops, force-pushes, or production deploys allows a single hallucination or prompt injection to cause irreversible data loss. Gate destructive and external-facing actions on explicit human confirmation.
Source Context: Autonomous coding or DevOps agent execution policy
Evidence: Unconfirmed destructive tool calls drop staging/production databases before an operator can intervene.
