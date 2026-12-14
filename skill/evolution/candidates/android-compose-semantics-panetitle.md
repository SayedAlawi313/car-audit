# Compose Custom Modal Overlays Missing semantics { paneTitle }

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { paneTitle = "..." }` to custom in-app modal overlays built with `Box` or `Surface` instead of `Dialog`.
- **Source Context:** Jetpack Compose UI Semantics `SemanticsPropertyReceiver.paneTitle()` (all Android API levels).
- **Evidence:** Custom modal overlays without `paneTitle` do not announce pane transitions to TalkBack when shown or dismissed.
