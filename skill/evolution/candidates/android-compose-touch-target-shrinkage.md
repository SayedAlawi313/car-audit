# Compose touch target shrinkage
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose touch target shrinkage]**: - **Compose touch target shrinkage**: Chaining `Modifier.clickable` before `Modifier.padding` binds the hit area only to the inner content, shrinking targets below the 48dp accessibility minimum; apply `padding` before `clickable` so padding expands the touch target.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
