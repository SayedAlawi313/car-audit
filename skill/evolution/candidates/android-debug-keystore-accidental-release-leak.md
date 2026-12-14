# Debug keystore accidental release leak
- **Target:** `skill/playbooks/technology/software/mobile/proguard-r8-rules.md`
- **Rule:** * **[Debug keystore accidental release leak]**: - **Debug keystore accidental release leak**: Falling back to `~/.android/debug.keystore` in release `signingConfig` lets anyone re-sign and overwrite the app; inject release signing via CI secrets and assert the release SHA-256 differs from the debug keystore.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
