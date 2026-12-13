# Compose Custom Controls Missing SemanticsPropertyReceiver.stateDescription

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Set `Modifier.semantics { stateDescription = ... }` on custom toggle, switch, or progress Composables instead of relying solely on `contentDescription`.
- **Source Context:** Jetpack Compose UI Semantics `stateDescription` (all Android API levels).
- **Evidence:** Custom controls that only set `contentDescription` without `stateDescription` fail to announce dynamic state changes to TalkBack.
