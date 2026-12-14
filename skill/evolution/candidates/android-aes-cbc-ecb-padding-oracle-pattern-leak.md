# AES-CBC / ECB Padding Oracle & Pattern Leak
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[AES-CBC / ECB Padding Oracle & Pattern Leak]**: Using `AES/CBC/PKCS5Padding` or `AES/ECB` for local encryption exposes data to padding-oracle or block-pattern attacks -> Use AEAD exclusively via `Cipher.getInstance("AES/GCM/NoPadding")`.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
