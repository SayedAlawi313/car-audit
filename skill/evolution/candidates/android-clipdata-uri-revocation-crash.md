# `ClipData` URI Revocation Crash
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[`ClipData` URI Revocation Crash]**: Caching ephemeral `content://` URIs from `ACTION_SEND` `clipData` across process restarts throws `SecurityException` when re-read -> Copy the stream to `cacheDir` immediately or catch `SecurityException` gracefully.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
