# Candidate: ShortcutManager Report Shortcut Used ID Exception
Target: playbooks/technology/software/mobile/native-and-cross-platform.md
Rule: Calling ShortcutManager reportShortcutUsed with an unregistered dynamic or pinned shortcut ID on API 25+ fails silently. Verify shortcut ID exists in getDynamicShortcuts before reporting usage.
Source Context: Native Android launcher shortcut manager
Evidence: System app prediction ranking fails to increment when reportShortcutUsed is called with unassigned shortcut string ID
