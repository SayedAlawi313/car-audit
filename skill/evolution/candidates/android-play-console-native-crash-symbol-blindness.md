# Play Console native crash symbol blindness
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Play Console native crash symbol blindness]**: - **Play Console native crash symbol blindness**: Building native C/C++ `.so` code without `ndk.debugSymbolLevel = "FULL"` in `buildTypes.release` hides file/line info behind raw hex addresses in Play Console; set `ndk.debugSymbolLevel = "FULL"` to bundle `.sym` files.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
