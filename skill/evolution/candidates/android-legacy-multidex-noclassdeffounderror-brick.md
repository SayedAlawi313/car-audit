# Legacy MultiDex `NoClassDefFoundError` Brick
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Legacy MultiDex `NoClassDefFoundError` Brick]**: Apps with `minSdk < 21` exceeding the 64K Dalvik method limit without `multiDexEnabled = true` and `MultiDexApplication` crash on launch with `NoClassDefFoundError` for classes in `classes2.dex` -> Enable `multiDexEnabled = true`, add `androidx.multidex:multidex`, and extend `MultiDexApplication`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
