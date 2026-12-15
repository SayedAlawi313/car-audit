# Candidate: Multi-Agent Unbounded State Reducer Bloat
Target: playbooks/technology/ai-and-prompts/multi-agent-orchestration.md
Rule: Append-only list reducers in shared agent state graphs accumulate full intermediate tool outputs across handoffs, causing quadratic token growth and context overflow; cap retained history or summarize completed turns via a bounded reducer.
Source Context: Multi-agent state graph orchestration
Evidence: State graphs using unbounded append reducers exceed model context limits after 10 or more agent handoffs when raw tool payloads remain in shared state.
