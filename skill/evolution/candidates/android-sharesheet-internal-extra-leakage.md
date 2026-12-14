# ShareSheet Internal Extra Leakage
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[ShareSheet Internal Extra Leakage]**: Reusing an internal routing `Intent` in `Intent.createChooser()` exposes internal extras (user IDs, tokens, flags) to arbitrary 3rd-party apps -> Construct a fresh `Intent(Intent.ACTION_SEND)` containing only `EXTRA_TEXT`/`EXTRA_STREAM`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
