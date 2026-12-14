# Gradle isReturnDefaultValues False
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle isReturnDefaultValues False]**: Setting `testOptions.unitTests.isReturnDefaultValues = true` makes unmocked Android framework calls return `null`/`0` instead of throwing, hiding broken test assumptions; keep it `false` and mock or use Robolectric explicitly.
- **Source Context:** Generic Android JVM unit test configuration (PR #128)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
