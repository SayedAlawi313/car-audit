# Compose state-driven animation recomposition thrashing
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose state-driven animation recomposition thrashing]**: - **Compose state-driven animation recomposition thrashing**: Passing animated floats/dps directly to `Modifier.alpha(animated)` or `Modifier.offset(x = animatedDp)` forces full recomposition on every animation frame; defer reads to Layout/Draw via `Modifier.graphicsLayer { alpha = ... }` or `Modifier.offset { IntOffset(...) }`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
