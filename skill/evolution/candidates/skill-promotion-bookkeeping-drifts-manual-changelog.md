# Promotion bookkeeping drifts when the changelog is manual
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Promotion bookkeeping drifts when the changelog is manual]**: - **Promotion bookkeeping drifts when the changelog is manual**: Trigger: a change adds a Learned Edge Cases bullet or leaf without updating `evolution/changelog.md`; Failure: promotion counters and leaf counts freeze; Fix: fail CI when `playbooks/**` changes leave `changelog.md` untouched.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
