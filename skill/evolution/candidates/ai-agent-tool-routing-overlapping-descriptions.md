# Candidate: Agent Tool Selection Ambiguity Overlapping Descriptions
Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md
Rule: Providing overlapping tool function descriptions to LLM tool router causes model to hallucinate or select incorrect tools. Maintain distinct non-overlapping semantic boundaries in tool metadata descriptions.
Source Context: Autonomous agent tool router registry
Evidence: Agent router randomly selects incorrect tool functions when tool description semantic boundaries overlap
