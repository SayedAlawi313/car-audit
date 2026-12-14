# AGP 8.0 manifest `package` build failure
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP 8.0 manifest `package` build failure]**: - **AGP 8.0 manifest `package` build failure**: Leaving `package="..."` in `AndroidManifest.xml` fails AGP 8+ builds; remove `package` from the manifest and declare `namespace = "..."` in `build.gradle.kts`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
