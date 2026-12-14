# Compose Dialog Fullscreen Insets Ignoring
- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Dialog Fullscreen Insets Ignoring]**: Setting `usePlatformDefaultWidth = false` on a Compose `Dialog` makes it full-screen but ignores system window insets, causing content to overlap the status/navigation bars -> Use `Modifier.windowInsetsPadding` or a custom `Window` with `DialogProperties(decorFitsSystemWindows = false)`.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** UI components overlap the navigation bar on devices with gesture navigation enabled.
