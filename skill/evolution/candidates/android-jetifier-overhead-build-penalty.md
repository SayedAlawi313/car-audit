# Jetifier overhead build penalty
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Jetifier overhead build penalty]**: - **Jetifier overhead build penalty**: Leaving `android.enableJetifier=true` in `gradle.properties` forces Gradle to scan and rewrite every `.jar`/`.aar` dependency on every build; set `android.enableJetifier=false` and replace any legacy Support-Library dependency.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
