# Play Integrity Client-Side Spoofing
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Play Integrity Client-Side Spoofing]**: Verifying `IntegrityManager` tokens locally on the Android client is trivially bypassed via Frida/Xposed hooks -> Send the raw token over HTTPS to a trusted backend for decryption and verdict validation.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
