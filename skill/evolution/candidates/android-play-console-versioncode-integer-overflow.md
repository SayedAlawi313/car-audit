# Play Console `versionCode` integer overflow
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Play Console `versionCode` integer overflow]**: - **Play Console `versionCode` integer overflow**: Encoding `YYYYMMDDHH` or ABI prefixes into `versionCode` can exceed the signed 32-bit `2147483647` limit and fail Play Console uploads; keep `versionCode` under 2.1 billion (e.g., `YYMMDDHH` or CI build number).
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
