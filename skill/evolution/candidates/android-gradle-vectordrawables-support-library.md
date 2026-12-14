# Gradle vectorDrawables.useSupportLibrary
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle vectorDrawables.useSupportLibrary]**: Enabling `vectorDrawables.useSupportLibrary = true` without `app:srcCompat` or `AppCompatResources.getDrawable()` crashes on API < 21 and fails in notifications/widgets; use `app:srcCompat` or disable when `minSdk >= 21`.
- **Source Context:** Generic Android VectorDrawable compatibility (PR #117)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
