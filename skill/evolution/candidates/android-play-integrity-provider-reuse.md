# Play Integrity StandardIntegrityTokenProvider Reuse
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[Play Integrity StandardIntegrityTokenProvider Reuse]**: Calling `StandardIntegrityManager.prepareIntegrityToken()` on every API request adds 1-3s latency and hits quota limits; warm up once at session start, reuse `StandardIntegrityTokenProvider`, and re-prepare only on `INTEGRITY_TOKEN_PROVIDER_INVALID`.
- **Source Context:** Generic Android Play Integrity API usage (PR #124)
- **Evidence:** Salvaged from closed PR audit (auditor-2)
