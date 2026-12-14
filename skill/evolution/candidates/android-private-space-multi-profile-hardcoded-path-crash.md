# Private Space / multi-profile hardcoded path crash
- **Target:** `skill/playbooks/technology/software/mobile/native-and-cross-platform.md`
- **Rule:** * **[Private Space / multi-profile hardcoded path crash]**: - **Private Space / multi-profile hardcoded path crash**: Hardcoding `/data/data/...` or `/data/user/0/...` fails with `FileNotFoundException`/`PermissionDenied` in Android 15 Private Space or Work Profiles (`user/10`); always resolve paths via `context.filesDir` / `context.cacheDir`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
