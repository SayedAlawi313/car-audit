# Compose Custom Tabs and Chips Missing semantics { selected = ... }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { selected = isSelected }` (or use `Modifier.selectable`) on custom tab or filter chip Composables.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.selected` (all Android API levels).
- **Evidence:** Custom tab or chip Composables using `Modifier.clickable` without `semantics { selected = isSelected }` fail to announce their selected state in TalkBack.
