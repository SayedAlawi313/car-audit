# AGP shrinkResources Stripping Resources.getIdentifier() Targets

- **Target:** playbooks/technology/software/mobile/proguard-r8-rules.md
- **Rule:** Declare dynamically looked-up resources (via `Resources.getIdentifier()`) in `res/raw/keep.xml` using `tools:keep` when `isShrinkResources = true` is enabled in release builds.
- **Source Context:** Android Gradle Plugin (AGP) and R8 resource shrinker in release builds (all Android API levels).
- **Evidence:** R8 resource shrinking only traces static `R.*` references and removes or replaces unreferenced resources with dummy stubs, causing `Resources.getIdentifier()` to return `0` or fail at runtime with `Resources.NotFoundException`.
