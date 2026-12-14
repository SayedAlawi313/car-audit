# Local AAR transitive dependency blackhole
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Local AAR transitive dependency blackhole]**: - **Local AAR transitive dependency blackhole**: Including a local `.aar` via `implementation(files("libs/sdk.aar"))` omits its `.pom` transitive dependencies and causes runtime `NoClassDefFoundError`; declare all required transitive dependencies explicitly or host in a Maven repo.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
