# App Bundle `language { enableSplit = false }` Localization Break
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[App Bundle `language { enableSplit = false }` Localization Break]**: Disabling `language` splits in `bundle` with Play Feature Delivery can strip non-system locales and break `AppCompatDelegate.setApplicationLocales()` in-app switching -> Keep `enableSplit = true` or dynamically install missing language splits via Play Core.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
