# Compose `testTag` UIAutomator invisibility
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose `testTag` UIAutomator invisibility]**: - **Compose `testTag` UIAutomator invisibility**: Applying `Modifier.testTag(...)` without `Modifier.semantics { testTagsAsResourceId = true }` on the root `ComposeView`/`Scaffold` hides test tags from UIAutomator, Appium, and Maestro; enable `testTagsAsResourceId = true`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
