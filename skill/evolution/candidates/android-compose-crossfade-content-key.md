# Compose Crossfade Content Key Reuse
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Crossfade Content Key Reuse]**: Animating between states with identical UI structures in `Crossfade`/`AnimatedContent` reuses stale `remember` state across transitions; provide an explicit `contentKey` or wrap in `key(targetState) { ... }`.
- **Source Context:** Generic Android Compose animation state audit (PR #96)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
