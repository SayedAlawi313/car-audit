# App Bundle `resources.arsc` string table explosion
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[App Bundle `resources.arsc` string table explosion]**: - **App Bundle `resources.arsc` string table explosion**: Merging 3rd-party SDKs bundles dozens of unused locale translations into the base APK; declare `resourceConfigurations += listOf("en", ...)` in `defaultConfig` to strip unused locales.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
