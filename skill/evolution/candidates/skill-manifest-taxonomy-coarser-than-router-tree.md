# Manifest taxonomy coarser than router tree
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Manifest taxonomy coarser than router tree]**: - **Manifest taxonomy coarser than router tree**: Trigger: a manifest's `subdomain` field groups multiple sub-routers under one label (`software`). Failure: 1-hop lookup cannot resolve the exact sub-router, pushing multi-hop traversal past the `<= 3` round-trip cap. Fix: carry the sub-category layer in the manifest so each leaf resolves through one router.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
