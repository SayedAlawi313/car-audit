# Gradle KSP Dynamic Arg Cache Invalidation
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle KSP Dynamic Arg Cache Invalidation]**: Passing volatile values (timestamps, git hashes) into `ksp { arg(...) }` invalidates incremental KSP processing on every build; keep KSP args deterministic and inject volatile metadata via `BuildConfig` or assets.
- **Source Context:** Generic Android KSP incremental build performance (PR #108)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
