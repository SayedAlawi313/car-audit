# Self-attested structural gates drift after the first merge
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Self-attested structural gates drift after the first merge]**: - **Self-attested structural gates drift after the first merge**: Trigger: a contributor rewrites a leaf and drops a mandatory H2 section while the only guard is a ticked CI box; Failure: lint exits 1 and later PRs inherit a red gate; Fix: restore the section and make lint a required status check.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
