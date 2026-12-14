# Compose Character-Limited Inputs Missing semantics { maxTextLength }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { maxTextLength = limit }` to custom character-limited `BasicTextField` inputs.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.maxTextLength()` (all Android API levels).
- **Evidence:** Character-limited inputs without `semantics { maxTextLength = limit }` do not inform TalkBack or Braille users of the maximum character limit.
