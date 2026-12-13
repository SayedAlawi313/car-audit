# Compose TextMeasurer Not Hoisted with rememberTextMeasurer()

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Hoist `rememberTextMeasurer()` in composition rather than constructing `TextMeasurer` inside `Canvas` or `drawBehind` draw scopes.
- **Source Context:** Jetpack Compose UI Text `rememberTextMeasurer()` (all Android API levels).
- **Evidence:** Constructing `TextMeasurer` inside a draw scope recreates the text layout cache on every draw frame and degrades frame times.
