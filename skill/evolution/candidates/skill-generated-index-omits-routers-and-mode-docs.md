# Generated index omits routers and mode docs
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Generated index omits routers and mode docs]**: - **Generated index omits routers and mode docs**: Trigger: a generated flat index (`llms.txt`) is the primary entry point for a read-only reader. Failure: it lists leaf URLs but omits `_index.md` routers and `evolution/` policy docs required by `SKILL.md`. Fix: derive index doc and router lists from the filesystem and assert in CI that every router and mode doc has an index link.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
