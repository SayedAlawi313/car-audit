# SafetyNet Attestation Shutdown Failure
- **Target:** `skill/playbooks/technology/software/mobile/android-security-and-runtime-code.md`
- **Rule:** * **[SafetyNet Attestation Shutdown Failure]**: Calling deprecated `SafetyNet.getClient().attest()` permanently fails now that SafetyNet is shut down -> Migrate to `StandardIntegrityManager` / `IntegrityManager` (Play Integrity API) with server-side verification.
- **Source Context:** Generic Android and skill audit (salvaged from closed PR)
- **Evidence:** Salvaged from closed PR audit (auditor-1)
