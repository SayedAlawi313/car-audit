# Compose Spacer and Decorative Box Given contentDescription Creating TalkBack Stops

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Leave `contentDescription` unset on purely decorative `Spacer` or empty layout `Box` Composables.
- **Source Context:** Jetpack Compose UI Semantics `contentDescription` (all Android API levels).
- **Evidence:** Setting `contentDescription` on decorative layout spacers creates unnecessary TalkBack focus stops.
