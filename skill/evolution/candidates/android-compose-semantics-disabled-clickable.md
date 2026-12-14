# Compose semantics { disabled() } Not Blocking clickable Interactions

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Set `enabled = false` on `Modifier.clickable(enabled = false)` (rather than only `Modifier.semantics { disabled() }`) when disabling interactive Composables.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.disabled()` (all Android API levels).
- **Evidence:** `Modifier.semantics { disabled() }` only marks the node as disabled for accessibility services and does not block pointer or click events.
