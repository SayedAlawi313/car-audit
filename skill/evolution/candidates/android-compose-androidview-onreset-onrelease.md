# Compose AndroidView Missing onReset and onRelease in LazyColumn

- **Target:** playbooks/technology/software/mobile/native-and-cross-platform.md
- **Rule:** Provide both `onReset` and `onRelease` callbacks when using `AndroidView` inside `LazyColumn` or `LazyRow` so views are reused across scroll recycling and cleaned up on permanent disposal.
- **Source Context:** Jetpack Compose UI `AndroidView` in lazy lists (Compose UI 1.4+, all Android API levels).
- **Evidence:** Using `AndroidView` in a lazy list without `onReset` destroys and recreates the `View` on every scroll-off/scroll-on; providing `onReset` without `onRelease` leaks resources when the item leaves composition permanently.
