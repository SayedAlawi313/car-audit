# Compose Custom Dropdowns Missing semantics { popup() }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { popup() }` (or use `DropdownMenu`) on custom dropdown or menu Composables so accessibility services announce popup state.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.popup()` (all Android API levels).
- **Evidence:** Custom dropdown or menu Composables built without `DropdownMenu` or `semantics { popup() }` do not announce popup state to TalkBack.
