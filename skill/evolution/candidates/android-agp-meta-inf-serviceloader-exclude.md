# AGP META-INF ServiceLoader Exclusion
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[AGP META-INF ServiceLoader Exclusion]**: Adding `excludes += "META-INF/*"` in `packaging.resources` strips `META-INF/services/**`, breaking `ServiceLoader` discovery (Coroutines `MainDispatcherFactory`, Room, Ktor); exclude only specific license/notice files.
- **Source Context:** Generic Android Gradle packaging resources (PR #101 / #112)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
