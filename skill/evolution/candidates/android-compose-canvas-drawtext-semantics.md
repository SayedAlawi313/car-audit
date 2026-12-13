# Compose Canvas.drawText Invisible to TalkBack Without semantics { text = ... }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { text = AnnotatedString(...) }` to custom text-rendering Composables that draw text via `Canvas.drawText` instead of `Text` or `BasicText`.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.text` (all Android API levels).
- **Evidence:** Text rendered directly via `Canvas.drawText` is invisible to TalkBack and accessibility services unless `semantics { text = ... }` is provided.
