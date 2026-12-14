# ShortcutManager setDynamicShortcuts max
- **Target:** skill/playbooks/technology/software/mobile/push-notifications-and-lifecycle.md
- **Rule:** * **[ShortcutManager Max]**: Pushing more shortcuts than getMaxShortcutCountPerActivity() throws -> Truncate dynamic shortcut list before setting
- **Source Context:** Generic Android ShortcutManager
- **Evidence:** java.lang.IllegalArgumentException: Max number of dynamic shortcuts exceeded
