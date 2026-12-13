# Compose Swipe and Long-Press Cards Missing CustomAccessibilityAction

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Expose secondary swipe or long-press actions on list items and cards via `Modifier.semantics { customActions = listOf(CustomAccessibilityAction(...)) }` for TalkBack and Switch Access users.
- **Source Context:** Jetpack Compose UI Semantics `CustomAccessibilityAction` (all Android API levels).
- **Evidence:** Actions that are only reachable via swipe gestures or long-press are inaccessible to TalkBack or Switch Access users without `CustomAccessibilityAction`.
