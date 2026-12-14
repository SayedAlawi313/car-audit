# Compose `composed {}` modifier allocation churn
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `composed {}` modifier allocation churn]**: - **Compose `composed {}` modifier allocation churn**: Using legacy `Modifier.composed { remember { ... } }` inside `LazyColumn` items allocates a new state context per item on every recomposition; migrate to `Modifier.Node` (`ModifierNodeElement`).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
