# Compose Modifier.clickable(indication = null) Removing Focus and Touch Feedback

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Use `LocalIndication.current` or a custom `Indication` instead of `indication = null` on `Modifier.clickable()` so touch, keyboard, and D-pad users retain visual feedback.
- **Source Context:** Jetpack Compose Foundation `LocalIndication` and `Modifier.clickable()` (all Android API levels).
- **Evidence:** Passing `indication = null` suppresses ripple and focus visual feedback, degrading accessibility for keyboard, D-pad, and touch navigation.
