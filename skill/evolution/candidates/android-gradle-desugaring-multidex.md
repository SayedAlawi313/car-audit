# Gradle Core Library Desugaring MultiDex
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle Core Library Desugaring MultiDex]**: Enabling `isCoreLibraryDesugaringEnabled = true` with `minSdk < 21` without `multiDexEnabled = true` fails dexing; set `multiDexEnabled = true` in `defaultConfig` whenever `minSdk < 21`.
- **Source Context:** Generic Android Gradle desugaring configuration (PR #110)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
