# Candidate: Peer Agents Deadlock Waiting on Each Other's Messages

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Designing a multi-agent workflow where Agent A waits for Agent B's output while Agent B waits for Agent A's approval creates a silent circular deadlock. Enforce a strict DAG or coordinator-mediated handoff with per-wait timeouts.
Source Context: Peer-to-peer multi-agent orchestration graph
Evidence: Both agents enter idle `waiting` states simultaneously, stalling the workflow until the session times out.
