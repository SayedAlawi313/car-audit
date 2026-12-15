# Candidate: Parallel Agents Mutating Shared JSON State File Lose Updates

Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Having multiple parallel subagents read, modify, and overwrite the same shared JSON or markdown progress file without file locking or coordinator-owned aggregation causes last-writer-wins data loss. Have workers return results via messages and let the coordinator write shared state.
Source Context: Parallel multi-agent workflow writing shared reports
Evidence: Concurrent subagents appending to a shared artifact overwrite sibling findings.
