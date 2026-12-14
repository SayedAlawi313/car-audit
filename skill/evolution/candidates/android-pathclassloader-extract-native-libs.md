# PathClassLoader Native Libs Extraction False
- **Target:** `playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[PathClassLoader Native Libs Extraction False]**: Setting `extractNativeLibs="false"` in the manifest fails if native `.so` libraries are not page-aligned (4KB) in the APK, causing `UnsatisfiedLinkError` -> Ensure zipalign is configured correctly with `-p` flag to page-align shared libraries.
- **Source Context:** Generic Android Subsystem audit
- **Evidence:** java.lang.UnsatisfiedLinkError: dlopen failed: ... file offset for the library is not page-aligned
