# Pinned Shortcuts Backward Compatibility via ShortcutManagerCompat

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Pinned Shortcuts Backward Compatibility via ShortcutManagerCompat]**: Calling platform `ShortcutManager.requestPinShortcut()` directly requires API 26+ and fails to check launcher support, whereas `ShortcutManagerCompat.requestPinShortcut()` handles API <= 25 fallback -> Check `ShortcutManagerCompat.isRequestPinShortcutSupported(context)` first and use `ShortcutManagerCompat.requestPinShortcut()` with `PendingIntent.FLAG_IMMUTABLE` for the result callback.
- **Source Context:** Generic Android ShortcutManagerCompat pinned shortcuts audit
- **Evidence:** Direct `ShortcutManager.requestPinShortcut()` requires API 26+ and skips launcher support checks unlike `ShortcutManagerCompat`
