# Orphan scan scoped to one subtree
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Orphan scan scoped to one subtree]**: - **Orphan scan scoped to one subtree**: Trigger: a package keeps helper docs (`catalogs/`, `examples/`) beside its `playbooks/` tree while `lint` only scans `playbooks/`. Failure: unreferenced helper docs ship unreachable while validation reports 0 errors. Fix: scan all package docs for inbound references and fail validation on zero-inbound files outside the entry point.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
