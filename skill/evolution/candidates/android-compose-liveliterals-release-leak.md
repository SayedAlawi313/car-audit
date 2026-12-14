# Compose LiveLiterals Release Build Bloat
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Compose LiveLiterals Release Build Bloat]**: Forcing `liveLiteralsEnabled = true` or `sourceInformation = true` in release builds bloats APK DEX size and embeds developer file/line paths; gate them on `BuildConfig.DEBUG` or let AGP manage per build type.
- **Source Context:** Generic Android Compose compiler release configuration (PR #95)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
