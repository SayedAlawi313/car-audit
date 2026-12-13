# Compose WindowInsets.ime.getBottom(density) Composition-Phase Recomposition

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose WindowInsets.ime.getBottom(density) Composition-Phase Recomposition]**: Reading `WindowInsets.ime.getBottom(LocalDensity.current)` directly in the composition body forces full recomposition on every frame of the keyboard animation -> Prefer `Modifier.imePadding()` (which defers reads to layout), or wrap `WindowInsets.ime.getBottom(density) > 0` in `remember { derivedStateOf { ... } }`.
- **Source Context:** Generic Android Jetpack Compose WindowInsets.ime performance audit
- **Evidence:** Reading `WindowInsets.ime.getBottom(density)` in composition forces per-frame recomposition during keyboard animations
