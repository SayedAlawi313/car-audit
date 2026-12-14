# Compose BringIntoViewRequester.bringIntoView() Ignored Before Layout

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Invoke `bringIntoViewRequester.bringIntoView()` inside a `LaunchedEffect` (or after layout/attachment) rather than synchronously during composition or before the target Composable is attached.
- **Source Context:** Jetpack Compose Foundation `BringIntoViewRequester` (all Android API levels).
- **Evidence:** Calling `bringIntoView()` before the target Composable is attached and laid out is silently ignored, leaving off-screen focused or newly revealed items scrolled out of view.
