# Compose Modifier.alpha(0f) Remaining Focusable Without hideFromAccessibility()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { hideFromAccessibility() }` (or remove the Composable from composition) when hiding elements visually with `Modifier.alpha(0f)`.
- **Source Context:** Jetpack Compose UI Semantics `hideFromAccessibility()` (all Android API levels).
- **Evidence:** Hiding a Composable with `Modifier.alpha(0f)` leaves it focusable and readable by TalkBack unless `hideFromAccessibility()` is set.
