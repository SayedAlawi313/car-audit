# Routing manifest exceeds context budget
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Routing manifest exceeds context budget]**: - **Routing manifest exceeds context budget**: Trigger: a router instructs readers to fetch the full manifest (`tree.json`, ~29.5k tokens) to locate one leaf. Failure: loading the full manifest crowds out guardrails and blows the ~4k-token budget. Fix: serve a filterable manifest so one pillar or subdomain slice fits the budget, and instruct readers to fetch only that slice.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
