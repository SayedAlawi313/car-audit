# Compose Decorative Icon or Image Using contentDescription = "" Instead of null

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Pass `contentDescription = null` (rather than `contentDescription = ""`) on decorative `Icon` or `Image` Composables.
- **Source Context:** Jetpack Compose accessibility `contentDescription` (all Android API levels).
- **Evidence:** Passing `contentDescription = ""` on a decorative `Icon` or `Image` still creates an empty focusable node in TalkBack, whereas `null` lets screen readers skip it.
