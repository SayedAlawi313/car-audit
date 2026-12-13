# Android 15 (API 35+) 16 KB Page Size Native Library Alignment

- **Target:** `playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Android 15 (API 35+) 16 KB Page Size Native Library Alignment]**: Apps targeting Android 15 (API 35+) with native `.so` libraries compiled for 4 KB ELF alignment fail on 16 KB page-size 64-bit devices when loaded directly from the APK (`extractNativeLibs="false"` / `useLegacyPackaging = false`) -> Recompile all native `.so` binaries with 16 KB ELF alignment and verify packaging via `jniLibs.useLegacyPackaging`.
- **Source Context:** Generic Android 15 16 KB page size native library audit
- **Evidence:** Unaligned 4 KB `.so` libraries fail to load on 16 KB page-size Android 15 devices when `extractNativeLibs="false"` / `useLegacyPackaging = false`
