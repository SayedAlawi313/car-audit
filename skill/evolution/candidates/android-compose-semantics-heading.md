# Compose Modifier.semantics { heading() } Omitted on Section Headers

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Add `Modifier.semantics { heading() }` to section header Composables on long or structured screens so TalkBack users can navigate by headings.
- **Source Context:** Jetpack Compose UI Semantics `heading()` (all Android API levels).
- **Evidence:** Omitting `heading()` on section titles forces screen-reader users to swipe sequentially through every item on the screen.
