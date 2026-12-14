# Emoji2 Bundled Config Fallback
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Emoji2 Bundled Config Fallback]**: Relying solely on `FontRequestEmojiCompatConfig` without a fallback renders modern Unicode emojis as tofu boxes (`?`) offline or without Play Services; bundle `emoji2-bundled` or provide `BundledEmojiCompatConfig`.
- **Source Context:** Generic Android Emoji2 compatibility (PR #133)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
