# Gradle `buildSrc` cache invalidation avalanche
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle `buildSrc` cache invalidation avalanche]**: - **Gradle `buildSrc` cache invalidation avalanche**: Placing volatile versions or build logic in `buildSrc/` invalidates the build-script classpath and remote/local cache for every module on any edit; move versions to `libs.versions.toml` and build logic to `includeBuild("build-logic")`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
