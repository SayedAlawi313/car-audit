# Robolectric `isIncludeAndroidResources` Memory Leak
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Robolectric `isIncludeAndroidResources` Memory Leak]**: Enabling `testOptions { unitTests.isIncludeAndroidResources = true }` in large projects balloons the Gradle test worker heap and causes `OutOfMemoryError` in CI -> Increase `maxHeapSize = "2G"` under `unitTests.all` and use Robolectric 4.10+.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
