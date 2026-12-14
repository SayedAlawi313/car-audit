# Third-Party Native Library `.so` Debug Symbol Strip
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Third-Party Native Library `.so` Debug Symbol Strip]**: AGP strips debug symbols from all `.so` files in release builds by default, leaving native crashes inside closed-source third-party `.aar` libraries unsymbolicated in Crashlytics/Sentry -> Add `packaging { jniLibs { keepDebugSymbols.add("**/libVendorSDK.so") } }` to preserve vendor symbols.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
