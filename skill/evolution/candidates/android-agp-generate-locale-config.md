# AGP generateLocaleConfig Per-App Languages
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP generateLocaleConfig Per-App Languages]**: Hand-maintaining `android:localeConfig` with locales lacking `values-xx/strings.xml` exposes broken languages in App Languages settings; use AGP `androidResources { generateLocaleConfig = true }`.
- **Source Context:** Generic Android 13+ per-app language preferences (PR #133)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
