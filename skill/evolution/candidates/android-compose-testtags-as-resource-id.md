# Compose testTag Invisible to UI Automator Without testTagsAsResourceId

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose testTag Invisible to UI Automator Without testTagsAsResourceId]**: Applying `Modifier.testTag()` in Jetpack Compose does not expose resource IDs to external black-box tools like UI Automator or Appium (`By.res(...)`) unless `testTagsAsResourceId = true` is set -> Set `Modifier.semantics { testTagsAsResourceId = true }` on a root-level container (`Scaffold` or `Surface`) so all nested `testTag`s map to `By.res(packageName, tag)`.
- **Source Context:** Generic Android Jetpack Compose UI Automator interoperability audit
- **Evidence:** `Modifier.testTag()` is invisible to UI Automator `By.res(...)` unless `Modifier.semantics { testTagsAsResourceId = true }` is enabled on an ancestor
