# Compose Custom Toggles Missing ToggleableState Semantics for TalkBack

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `Modifier.toggleable` or `Modifier.semantics { toggleableState = ToggleableState(...) }` on custom checkboxes, switches, and tri-state toggles.
- **Source Context:** Jetpack Compose UI Semantics `ToggleableState` (all Android API levels).
- **Evidence:** Custom toggles built without `toggleable` or `toggleableState` fail to announce checked, unchecked, or indeterminate state in TalkBack.
