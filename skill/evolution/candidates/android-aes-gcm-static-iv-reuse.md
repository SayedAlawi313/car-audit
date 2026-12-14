# AES-GCM Static IV Reuse
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[AES-GCM Static IV Reuse]**: Hardcoding a static or zeroed IV (`ByteArray(12)`) with `GCMParameterSpec` breaks AES-GCM confidentiality and integrity across encryptions -> Let Android Keystore generate a fresh random `cipher.iv` per encryption and store it with the ciphertext.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
