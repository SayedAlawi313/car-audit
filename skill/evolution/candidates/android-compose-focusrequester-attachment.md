# Compose FocusRequester.requestFocus() IllegalStateException Before Attachment

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose FocusRequester.requestFocus() IllegalStateException Before Attachment]**: Calling `focusRequester.requestFocus()` directly during composition, when the target composable is hidden (`if (visible)`), or when `Modifier.focusRequester()` is placed after `.focusable()`, throws `IllegalStateException: FocusRequester is not initialized` -> Place `Modifier.focusRequester(focusRequester)` before `.focusable()`, and invoke `requestFocus()` inside `LaunchedEffect` or an event callback only when the node is attached.
- **Source Context:** Generic Android Jetpack Compose FocusRequester runtime audit
- **Evidence:** Calling `focusRequester.requestFocus()` before node attachment or after `.focusable()` throws `IllegalStateException: FocusRequester is not initialized`
