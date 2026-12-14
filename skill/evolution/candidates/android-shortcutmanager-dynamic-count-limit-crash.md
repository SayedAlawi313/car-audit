# `ShortcutManager` dynamic count limit crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[`ShortcutManager` dynamic count limit crash]**: - **`ShortcutManager` dynamic count limit crash**: Calling `setDynamicShortcuts()` without capping to `shortcutManager.maxShortcutCountPerActivity` throws `IllegalArgumentException` on stricter OEM launchers; slice the list to `maxCount` before publishing.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
