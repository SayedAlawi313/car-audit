# Gradle `androidTest` manifest merging collisions
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Gradle `androidTest` manifest merging collisions]**: - **Gradle `androidTest` manifest merging collisions**: Defining `android:theme` or `android:name` in `androidTest/AndroidManifest.xml` without `tools:replace` fails `assembleAndroidTest` manifest merging; add `tools:replace="android:theme,android:name"` on `<application>`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
