# Native Hardware Codec Resource Leaks
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Native Hardware Codec Resource Leaks]**: - **Native Hardware Codec Resource Leaks**: Sequential `.release()` calls on Android `MediaExtractor`/`MediaMuxer` inside a `finally` block leak file descriptors if the first call throws -> Wrap each native `.release()` call in an independent `runCatching {}` block.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
