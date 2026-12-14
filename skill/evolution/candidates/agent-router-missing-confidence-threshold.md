# Candidate: Enforce Minimum Confidence Threshold in Skill Routers

Target: playbooks/technology/ai-and-prompts/agent-skills-and-routers.md

Rule: Require a minimum similarity or classifier confidence threshold before dispatching to a specialized skill, because top-1 nearest-neighbor routing without a floor forces out-of-domain prompts into the least-wrong skill.

Source Context: technology ai-and-prompts agent-skills-and-routers

Evidence: Observed in embedding-based skill routers where unrelated user queries matched the closest skill above zero and triggered incorrect toolchains.
