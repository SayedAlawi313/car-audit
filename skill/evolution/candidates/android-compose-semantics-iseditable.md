# Compose Custom Editable Fields Missing semantics { isEditable = true }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { isEditable = true }` to custom editable input Composables that are not built with `BasicTextField`.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.isEditable` (all Android API levels).
- **Evidence:** Custom editable Composables without `isEditable = true` are not recognized as editable fields by TalkBack or Switch Access.
