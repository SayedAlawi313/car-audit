# Angle-bracket HTML stripping in path templates (plus fix <pillar> -> {pillar} in skill/SKILL.md:49)
- **Target:** `skill/playbooks/technology/ai-and-prompts/agent-skills-and-routers.md`
- **Rule:** * **[Angle-bracket HTML stripping in path templates (plus fix <pillar> -> {pillar} in skill/SKILL.md:49)]**: - **Angle-bracket HTML stripping in path templates**: URL/path templates using `<variable>` syntax are stripped by HTML-sanitizing web readers, producing broken `//` 404 paths; use `{variable}` placeholders in all markdown path templates.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
