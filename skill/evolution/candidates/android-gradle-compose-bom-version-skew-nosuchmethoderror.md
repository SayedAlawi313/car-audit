# Gradle Compose BOM Version Skew `NoSuchMethodError`
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle Compose BOM Version Skew `NoSuchMethodError`]**: Using `platform(libs.compose.bom)` in the `app` module while omitting it in feature or library modules resolves mismatched Compose artifact versions and crashes with `NoSuchMethodError` at runtime -> Declare `implementation(platform(libs.compose.bom))` uniformly across every Compose module or via a convention plugin.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
