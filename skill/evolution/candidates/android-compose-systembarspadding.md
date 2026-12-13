# Compose Edge-to-Edge System Bar Overlap Without systemBarsPadding or Scaffold innerPadding

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose Edge-to-Edge System Bar Overlap Without systemBarsPadding or Scaffold innerPadding]**: Enabling `enableEdgeToEdge()` (or targeting API 35+) without applying `Scaffold`'s `innerPadding` or `Modifier.systemBarsPadding()` / `statusBarsPadding()` / `navigationBarsPadding()` causes headers and bottom action bars to render underneath system bars -> Apply `Scaffold(content = { innerPadding -> ... })` or `Modifier.systemBarsPadding()` (which consumes insets so child layouts do not double-pad).
- **Source Context:** Generic Android Jetpack Compose edge-to-edge inset modifiers audit
- **Evidence:** Omitting `Scaffold` `innerPadding` or `Modifier.systemBarsPadding()` under `enableEdgeToEdge()` / API 35+ renders UI underneath system bars
