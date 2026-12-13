# AGP 8.0+ Disabling BuildConfig Generation by Default

- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** Explicitly enable `buildFeatures { buildConfig = true }` in `build.gradle` / `build.gradle.kts` for modules that reference `BuildConfig.DEBUG` or custom `buildConfigField` values on AGP 8.0+.
- **Source Context:** Android Gradle Plugin (AGP) 8.0+ module build configuration.
- **Evidence:** AGP 8.0 sets `android.defaults.buildfeatures.buildconfig=false` by default, causing modules that reference `BuildConfig` without `buildFeatures { buildConfig = true }` to fail compilation.
