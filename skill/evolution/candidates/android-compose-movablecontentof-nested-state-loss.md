# Compose `movableContentOf` nested state loss
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `movableContentOf` nested state loss]**: - **Compose `movableContentOf` nested state loss**: Reparenting `movableContentOf` blocks that rely on implicit parent `CompositionLocal` or parent `remember` state resets or crashes on move; pass all parent-dependent state explicitly as `movableContentOf { ... }` parameters.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
